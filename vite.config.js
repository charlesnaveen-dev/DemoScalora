import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localEnquiryApiPlugin() {
  return {
    name: 'local-enquiry-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      ['RESEND_API_KEY', 'ENQUIRY_FROM_EMAIL', 'ENQUIRY_TO_EMAIL'].forEach((key) => {
        if (!process.env[key] && env[key]) {
          process.env[key] = env[key];
        }
      });

      server.middlewares.use('/api/enquiry', async (req, res) => {
        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }
        const rawBody = Buffer.concat(chunks).toString('utf8');

        const mockRes = {
          statusCode: 200,
          setHeader(name, value) {
            res.setHeader(name, value);
          },
          status(code) {
            this.statusCode = code;
            res.statusCode = code;
            return this;
          },
          json(payload) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(payload));
            return this;
          },
        };

        try {
          const { default: handler } = await import('./api/enquiry.js');
          req.body = rawBody;
          await handler(req, mockRes);
        } catch (err) {
          console.error('[local-enquiry-api] Handler error:', err?.name || 'Error');
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local enquiry handler failed.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localEnquiryApiPlugin()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (
            id.includes('/node_modules/three/') ||
            id.includes('/node_modules/@react-three/')
          ) {
            return 'three-vendor';
          }
          if (id.includes('/node_modules/gsap/') || id.includes('/node_modules/lenis/')) {
            return 'motion-vendor';
          }
          if (id.includes('/node_modules/react-router')) {
            return 'router-vendor';
          }
        },
      },
    },
  },
});
