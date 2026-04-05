import 'dotenv/config';
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (name, email, password, role = 'viewer') => {
  const existingUser = await pool.query(
    'SELECT * FROM users WHERE email = $1', [email]
  );
  if (existingUser.rows.length > 0) {
    throw new Error('Email already registered');
  }

  const password_hash = await bcrypt.hash(password, 10);

  const result = await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, password_hash, role]
  );

  return result.rows[0];
};

export const loginUser = async (email, password) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1', [email]
  );

  const user = result.rows[0];

  if (!user) throw new Error('Invalid email or password');
  if (!user.is_active) throw new Error('Your account has been deactivated');

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) throw new Error('Invalid email or password');

  const token = jwt.sign(
    { userId: user.id, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { token, user };
};