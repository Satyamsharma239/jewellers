import { fetchVaranasiRates } from '../lib/fetchVaranasiRates.mjs';

export default async function handler(req, res) {
  try {
    const rates = await fetchVaranasiRates();
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=3600'
    );
    return res.status(200).json(rates);
  } catch (error) {
    return res.status(502).json({
      error: 'Unable to fetch live Varanasi rates at this moment',
      message: error?.message || 'Upstream error',
    });
  }
}
