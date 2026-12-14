import { Router } from 'express';
import { staffController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES, MANAGEMENT_ROLES } from '../utils/constants.js';
import { staffSchema } from '../validators/management.validator.js';

const router = Router();

router.use(authenticate);
router.get('/', authorizeRoles(...MANAGEMENT_ROLES), staffController.list);
router.get('/:id', authorizeRoles(...MANAGEMENT_ROLES), staffController.getById);
router.post(
  '/',
  authorizeRoles(...ADMIN_ROLES),
  validate(staffSchema),
  staffController.create
);
router.patch(
  '/:id',
  authorizeRoles(...ADMIN_ROLES),
  validate(staffSchema.partial()),
  staffController.update
);
router.delete('/:id', authorizeRoles(...ADMIN_ROLES), staffController.remove);

export default router;
