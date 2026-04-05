import 'dotenv/config';
import pool from './src/config/db.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  console.log('Seeding database...');

  // clear existing data
  await pool.query('DELETE FROM financial_records');
  await pool.query('DELETE FROM users');

  // create users
  const password = await bcrypt.hash('Test@1234', 10);

  const adminUser = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    ['Admin User', 'admin@test.com', password, 'admin']
  );

  const analystUser = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    ['Analyst User', 'analyst@test.com', password, 'analyst']
  );

  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)`,
    ['Viewer User', 'viewer@test.com', password, 'viewer']
  );

  const adminId = adminUser.rows[0].id;
  const analystId = analystUser.rows[0].id;

  // create sample records
  const records = [
    [adminId, 50000, 'income', 'salary', '2026-01-01', 'January salary'],
    [adminId, 8000, 'expense', 'food', '2026-01-05', 'Groceries'],
    [adminId, 1500, 'expense', 'transport', '2026-01-10', 'Fuel'],
    [adminId, 50000, 'income', 'salary', '2026-02-01', 'February salary'],
    [adminId, 12000, 'expense', 'rent', '2026-02-05', 'Monthly rent'],
    [analystId, 30000, 'income', 'freelance', '2026-02-15', 'Freelance project'],
    [analystId, 5000, 'expense', 'utilities', '2026-02-20', 'Electricity bill'],
    [adminId, 50000, 'income', 'salary', '2026-03-01', 'March salary'],
    [analystId, 8000, 'expense', 'food', '2026-03-10', 'Dining out'],
    [analystId, 20000, 'income', 'freelance', '2026-03-20', 'Freelance project'],
    [adminId, 3000, 'expense', 'entertainment', '2026-03-25', 'Movies and events'],
    [adminId, 50000, 'income', 'salary', '2026-04-01', 'April salary'],
    [analystId, 10000, 'expense', 'rent', '2026-04-02', 'Rent payment'],
    [adminId, 2000, 'expense', 'transport', '2026-04-03', 'Cab rides'],
    [analystId, 15000, 'income', 'freelance', '2026-04-04', 'Freelance payment'],
  ];

  for (const record of records) {
    await pool.query(
      `INSERT INTO financial_records (user_id, amount, type, category, date, notes)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      record
    );
  }

  console.log('Seeding complete.');
  console.log('---');
  console.log('Test accounts (all passwords: Test@1234)');
  console.log('Admin:    admin@test.com');
  console.log('Analyst:  analyst@test.com');
  console.log('Viewer:   viewer@test.com');
  process.exit(0);
};

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});