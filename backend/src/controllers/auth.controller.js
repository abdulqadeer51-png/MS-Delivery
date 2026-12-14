import * as authService from '../services/auth.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginWithPassword(req.body);
  res.status(200).json({ success: true, data: result });
});

export const register = asyncHandler(async (req, res) => {
  const profile = await authService.registerUser(req.body, req.user?.role);
  res.status(201).json({ success: true, data: profile });
});

export const me = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const updated = await authService.updateOwnProfile(req.user.id, req.body);
  res.status(200).json({ success: true, data: updated });
});

export const logout = asyncHandler(async (_req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully.' });
});
