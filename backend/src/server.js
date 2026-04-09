import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function startServer() {
  await connectDatabase(env.mongoUri);

  const app = createApp({
    adminEmail: env.adminEmail,
    adminPassword: env.adminPassword,
    adminJwtSecret: env.adminJwtSecret,
    clientOrigin: env.clientOrigin,
  });

  app.listen(env.port, () => {
    console.log(`Backend server running on http://localhost:${env.port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start backend server:', error);
  process.exit(1);
});
