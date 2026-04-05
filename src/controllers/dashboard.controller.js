import { getSummary, getUserStats } from '../services/dashboard.service.js';

export const getDashboard = async (req, res) => {
  const summary = await getSummary();
  let userStats = null;

  if (req.user.role === 'admin') {
    userStats = await getUserStats();
  }

  res.render(`dashboard/${req.user.role}`, { summary, userStats });
};