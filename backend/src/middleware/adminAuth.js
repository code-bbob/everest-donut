import jwt from 'jsonwebtoken';

export function adminAuth({ adminJwtSecret }) {
  return (req, res, next) => {
    const authorization = req.header('authorization') || '';
    const [scheme, token] = authorization.split(' ');

    if (!adminJwtSecret) {
      return res.status(500).json({ error: 'Admin JWT secret is not configured.' });
    }

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'Missing or invalid authorization token.' });
    }

    try {
      const decoded = jwt.verify(token, adminJwtSecret);
      req.admin = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({ error: 'Invalid or expired token.' });
    }
  };
}
