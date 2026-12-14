import { Router } from 'express';
import { reportController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { MANAGEMENT_ROLES } from '../utils/constants.js';

const router = Router();

router.get(
  '/summary',
  authenticate,
  authorizeRoles(...MANAGEMENT_ROLES),
  reportController.summary
);

export default router;
