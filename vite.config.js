import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fetchVaranasiRates } from './lib/fetchVaranasiRates.mjs';

function varanasiRatesApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/rates', async (_req, res) => {
      try {
        const rates = await fetchVaranasiRates();
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(rates));
      } catch (err) {
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err?.message || 'Rate fetch failed' }));
      }
    });
  };

  return {
    name: 'varanasi-rates-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), varanasiRatesApiPlugin()],
});
