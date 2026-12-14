import { Router } from 'express';
import { customerController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES, INTERNAL_ROLES } from '../utils/constants.js';
import { customerSchema } from '../validators/management.validator.js';

const router = Router();

router.use(authenticate);
router.get('/', authorizeRoles(...INTERNAL_ROLES), customerController.list);
router.get('/:id', authorizeRoles(...INTERNAL_ROLES), customerController.getById);
router.post(
  '/',
  authorizeRoles(...INTERNAL_ROLES),
  validate(customerSchema),
  customerController.create
);
router.patch(
  '/:id',
  authorizeRoles(...INTERNAL_ROLES),
  validate(customerSchema.partial()),
  customerController.update
);
router.delete('/:id', authorizeRoles(...ADMIN_ROLES), customerController.remove);

export default router;
