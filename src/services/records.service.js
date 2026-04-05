import pool from '../config/db.js';

export const getRecords = async ({ type, category, from, to } = {}) => {
  let query = 'SELECT * FROM financial_records WHERE is_deleted = false';
  const params = [];
  let i = 1;

  if (type) { query += ` AND type = $${i++}`; params.push(type); }
  if (category) { query += ` AND category = $${i++}`; params.push(category); }
  if (from) { query += ` AND date >= $${i++}`; params.push(from); }
  if (to) { query += ` AND date <= $${i++}`; params.push(to); }

  query += ' ORDER BY created_at DESC';

  const result = await pool.query(query, params);
  return result.rows;
};

export const getRecordById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM financial_records WHERE id = $1 AND is_deleted = false', [id]
  );
  return result.rows[0];
};

export const createRecord = async ({ user_id, amount, type, category, date, notes }) => {
  const result = await pool.query(
    `INSERT INTO financial_records (user_id, amount, type, category, date, notes)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [user_id, amount, type, category, date, notes]
  );
  return result.rows[0];
};

export const updateRecord = async (id, { amount, type, category, date, notes }) => {
  const result = await pool.query(
    `UPDATE financial_records
     SET amount = $1, type = $2, category = $3, date = $4, notes = $5, updated_at = NOW()
     WHERE id = $6 AND is_deleted = false RETURNING *`,
    [amount, type, category, date, notes, id]
  );
  return result.rows[0];
};

export const softDeleteRecord = async (id) => {
  await pool.query(
    'UPDATE financial_records SET is_deleted = true WHERE id = $1', [id]
  );
};