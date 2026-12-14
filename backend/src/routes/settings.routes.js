import { Router } from 'express';
import { settingsController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES } from '../utils/constants.js';
import { websiteSettingsSchema } from '../validators/management.validator.js';

const router = Router();

router.get('/', settingsController.get);
router.put(
  '/',
  authenticate,
  authorizeRoles(...ADMIN_ROLES),
  validate(websiteSettingsSchema),
  settingsController.update
);

export default router;
