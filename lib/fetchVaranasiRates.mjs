const REQUEST_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/json',
};

const NEXT_DATA_REGEX = /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/;

function extractNextData(html) {
  const match = html.match(NEXT_DATA_REGEX);
  if (!match) {
    throw new Error('Missing __NEXT_DATA__ payload');
  }
  return JSON.parse(match[1]);
}

function roundTwo(value) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.round(value * 100) / 100
    : 0;
}

async function fetchFromGroww() {
  const [goldRes, silverRes] = await Promise.all([
    fetch('https://groww.in/gold-rates/gold-rate-today-in-varanasi', {
      headers: REQUEST_HEADERS,
    }),
    fetch('https://groww.in/silver-rates/silver-rate-today-in-varanasi', {
      headers: REQUEST_HEADERS,
    }),
  ]);

  if (!goldRes.ok || !silverRes.ok) {
    throw new Error(`Groww returned ${goldRes.status}/${silverRes.status}`);
  }

  const [goldHtml, silverHtml] = await Promise.all([
    goldRes.text(),
    silverRes.text(),
  ]);

  const goldProps = extractNextData(goldHtml)?.props?.pageProps;
  const silverProps = extractNextData(silverHtml)?.props?.pageProps;

  const phys = goldProps?.goldRateData?.physicalGoldRate || {};
  const varanasiGold = phys.varanasi || phys['uttar-pradesh'] || phys.lucknow;
  if (!varanasiGold?.price?.TWENTY_FOUR || !varanasiGold?.price?.TWENTY_TWO) {
    throw new Error('Varanasi gold rates missing in Groww response');
  }

  const cityRates = silverProps?.cityRates || [];
  const varanasiSilver =
    cityRates.find((c) => c.slug === 'varanasi') ||
    cityRates.find((c) => c.stateSlug === 'uttar-pradesh') ||
    silverProps?.currentLocation;

  const silverToday = Number(varanasiSilver?.todayPrice || 0);
  const silverYesterday = Number(varanasiSilver?.yesterdayPrice || silverToday);
  const silverChangePct =
    silverYesterday > 0 ? ((silverToday - silverYesterday) / silverYesterday) * 100 : 0;

  return {
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    currency: 'INR',
    unit: 'per gram',
    date: varanasiGold.date || silverProps?.snapshotDate || new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString(),
    source: 'Varanasi Bullion Reference (UP)',
    gold24k: Math.round(Number(varanasiGold.price.TWENTY_FOUR)),
    gold22k: Math.round(Number(varanasiGold.price.TWENTY_TWO)),
    gold18k: Math.round(
      Number(varanasiGold.price.EIGHTEEN || varanasiGold.price.TWENTY_FOUR * 0.75)
    ),
    silver999: Math.round(silverToday),
    changePct: {
      gold24k: roundTwo(varanasiGold.percentageChange?.TWENTY_FOUR),
      gold22k: roundTwo(varanasiGold.percentageChange?.TWENTY_TWO),
      gold18k: roundTwo(varanasiGold.percentageChange?.EIGHTEEN),
      silver999: roundTwo(silverChangePct),
    },
  };
}

function parseIndianNumber(text) {
  return Number(String(text || '').replace(/[^0-9.]/g, '')) || 0;
}

async function fetchFromGoodreturns() {
  const [goldRes, silverRes] = await Promise.all([
    fetch('https://www.goodreturns.in/gold-rates/varanasi.html', {
      headers: REQUEST_HEADERS,
    }),
    fetch('https://www.goodreturns.in/silver-rates/varanasi.html', {
      headers: REQUEST_HEADERS,
    }),
  ]);

  if (!goldRes.ok || !silverRes.ok) {
    throw new Error(`Goodreturns returned ${goldRes.status}/${silverRes.status}`);
  }

  const [goldHtml, silverHtml] = await Promise.all([
    goldRes.text(),
    silverRes.text(),
  ]);

  const gold24Match = goldHtml.match(/24K[^₹]{0,80}₹\s?([0-9,]+)/i);
  const gold22Match = goldHtml.match(/22K[^₹]{0,80}₹\s?([0-9,]+)/i);
  const silver10gMatch = silverHtml.match(/10 gram[\s\S]{0,250}₹\s?([0-9,]+)/i);

  const gold24k = parseIndianNumber(gold24Match?.[1]);
  const gold22k = parseIndianNumber(gold22Match?.[1]) || Math.round(gold24k * 0.9166);
  const silver999 = Math.round(parseIndianNumber(silver10gMatch?.[1]) / 10);

  if (!gold24k || !gold22k || !silver999) {
    throw new Error('Could not parse Goodreturns Varanasi fallback');
  }

  return {
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    currency: 'INR',
    unit: 'per gram',
    date: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString(),
    source: 'Varanasi Bullion Reference (UP)',
    gold24k,
    gold22k,
    gold18k: Math.round(gold24k * 0.75),
    silver999,
    changePct: {
      gold24k: 0,
      gold22k: 0,
      gold18k: 0,
      silver999: 0,
    },
  };
}

export async function fetchVaranasiRates() {
  try {
    return await fetchFromGroww();
  } catch (primaryErr) {
    return await fetchFromGoodreturns();
  }
}
