import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AdminUser } from '../models/adminUser.js';

export function createAdminAuthRouter({ adminJwtSecret }) {
  const router = Router();

  router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    if (!adminJwtSecret) {
      return res.status(500).json({ error: 'Admin auth is not configured on server.' });
    }

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const admin = await AdminUser.findOne({ email: normalizedEmail });

      if (!admin) {
        return res.status(401).json({ error: 'Invalid admin credentials.' });
      }

      const passwordMatches = await bcrypt.compare(password, admin.passwordHash);

      if (!passwordMatches) {
        return res.status(401).json({ error: 'Invalid admin credentials.' });
      }

      const token = jwt.sign({ email: admin.email, role: 'admin' }, adminJwtSecret, {
        expiresIn: '12h',
      });

      return res.json({
        message: 'Admin login successful.',
        data: {
          token,
          admin: { email: admin.email },
        },
      });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to authenticate admin.' });
    }
  });

  return router;
}
