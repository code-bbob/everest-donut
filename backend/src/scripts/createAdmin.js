import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDatabase } from '../config/db.js';
import { AdminUser } from '../models/adminUser.js';

dotenv.config();

//pnpm --dir backend run create:admin -- admin@yakdonut.com bibeshbibesh

async function createAdmin() {
  const email = process.argv[2];
  const password = process.argv[3];
  const mongoUri = process.env.MONGO_URI || '';

  if (!email || !password) {
    console.error('Usage: pnpm --dir backend run create:admin -- <email> <password>');
    process.exit(1);
  }

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in environment variables.');
  }

  await connectDatabase(mongoUri);

  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 12);

  await AdminUser.findOneAndUpdate(
    { email: normalizedEmail },
    { email: normalizedEmail, passwordHash },
    { upsert: true, new: true }
  );

  console.log(`Admin account saved in MongoDB for ${normalizedEmail}`);
}

createAdmin().catch((error) => {
  console.error('Failed to create admin account:', error);
  process.exit(1);
});