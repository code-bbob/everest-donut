import cors from 'cors';
import express from 'express';
import { createContactMessagesRouter } from './routes/contactMessages.js';
import { createAdminAuthRouter } from './routes/adminAuth.js';

export function createApp({ adminEmail, adminPassword, adminJwtSecret, clientOrigin }) {
  const app = express();

  app.use(
    cors({
      origin: clientOrigin,
    })
  );
  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/admin', createAdminAuthRouter({ adminEmail, adminPassword, adminJwtSecret }));
  app.use('/api/contact-messages', createContactMessagesRouter({ adminJwtSecret }));

  return app;
}
