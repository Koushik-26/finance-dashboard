import pool from '../config/db.js';

export const getSummary = async () => {
  const [totals, byCategory, monthlyTrend, recentRecords] = await Promise.all([

    pool.query(`
      SELECT type, SUM(amount) as total
      FROM financial_records
      WHERE is_deleted = false
      GROUP BY type
    `),

    pool.query(`
      SELECT category, SUM(amount) as total
      FROM financial_records
      WHERE is_deleted = false
      GROUP BY category
      ORDER BY total DESC
    `),

    pool.query(`
      SELECT
        TO_CHAR(DATE_TRUNC('month', date), 'Mon YYYY') as month,
        SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as income,
        SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as expense
      FROM financial_records
      WHERE is_deleted = false
      GROUP BY DATE_TRUNC('month', date)
      ORDER BY DATE_TRUNC('month', date) DESC
      LIMIT 6
    `),

    pool.query(`
      SELECT * FROM financial_records
      WHERE is_deleted = false
      ORDER BY created_at DESC
      LIMIT 5
    `)
  ]);

  const incomeRow = totals.rows.find(r => r.type === 'income');
  const expenseRow = totals.rows.find(r => r.type === 'expense');
  const totalIncome = parseFloat(incomeRow?.total || 0);
  const totalExpenses = parseFloat(expenseRow?.total || 0);

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    byCategory: byCategory.rows,
    monthlyTrend: monthlyTrend.rows,
    recentRecords: recentRecords.rows
  };
};

export const getUserStats = async () => {
  const result = await pool.query(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN is_active = true THEN 1 ELSE 0 END) as active,
      SUM(CASE WHEN is_active = false THEN 1 ELSE 0 END) as inactive
    FROM users
  `);
  return result.rows[0];
};