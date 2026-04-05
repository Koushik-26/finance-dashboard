const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).send('Access denied. You do not have permission.');
  }
  next();
};

export default requireRole;