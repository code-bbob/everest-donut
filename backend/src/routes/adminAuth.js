import { Router } from 'express';
import jwt from 'jsonwebtoken';

export function createAdminAuthRouter({ adminEmail, adminPassword, adminJwtSecret }) {
  const router = Router();

  router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    if (!adminEmail || !adminPassword || !adminJwtSecret) {
      return res.status(500).json({ error: 'Admin auth is not configured on server.' });
    }

    if (email !== adminEmail || password !== adminPassword) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }

    const token = jwt.sign({ email, role: 'admin' }, adminJwtSecret, {
      expiresIn: '12h',
    });

    return res.json({
      message: 'Admin login successful.',
      data: {
        token,
        admin: { email },
      },
    });
  });

  return router;
}
