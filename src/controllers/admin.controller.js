import * as adminService from '../services/admin.service.js';

export const getUsers = async (req, res) => {
  const users = await adminService.getAllUsers();
  res.render('admin/admin', { users });
};

export const postUpdateRole = async (req, res) => {
  const { role } = req.body;
  await adminService.updateUserRole(req.params.id, role);
  res.redirect('/admin/users');
};

export const postToggleStatus = async (req, res) => {
  await adminService.toggleUserStatus(req.params.id);
  res.redirect('/admin/users');
};