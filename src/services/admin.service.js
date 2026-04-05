import pool from '../config/db.js';

export const getAllUsers = async () => {
  const result = await pool.query(
    'SELECT id, name, email, role, is_active, created_at FROM users ORDER BY created_at DESC'
  );
  return result.rows;
};

export const updateUserRole = async (id, role) => {
  await pool.query(
    'UPDATE users SET role = $1 WHERE id = $2', [role, id]
  );
};

export const toggleUserStatus = async (id) => {
  await pool.query(
    'UPDATE users SET is_active = NOT is_active WHERE id = $1', [id]
  );
};