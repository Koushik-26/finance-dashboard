import { registerUser, loginUser } from '../services/auth.service.js';

export const getLogin = (req, res) => {
  res.render('auth/login', { error: null });
};

export const postRegister = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    await registerUser(name, email, password, role);
    res.redirect('/auth/login');
  } catch (err) {
    res.render('auth/login', { error: err.message });
  }
};

export const postLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const { token } = await loginUser(email, password);
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/login', { error: err.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/auth/login');
};