import { Router } from 'express';
import { branchController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES, MANAGEMENT_ROLES } from '../utils/constants.js';
import { branchSchema } from '../validators/management.validator.js';

const router = Router();

// Public read for coverage/hub listings
router.get('/', branchController.list);
router.get('/:id', branchController.getById);

router.post(
  '/',
  authenticate,
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(branchSchema),
  branchController.create
);
router.patch(
  '/:id',
  authenticate,
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(branchSchema.partial()),
  branchController.update
);
router.delete(
  '/:id',
  authenticate,
  authorizeRoles(...ADMIN_ROLES),
  branchController.remove
);

export default router;
