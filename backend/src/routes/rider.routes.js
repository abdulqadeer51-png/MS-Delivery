import { Router } from 'express';
import { riderController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES, INTERNAL_ROLES, MANAGEMENT_ROLES } from '../utils/constants.js';
import { riderSchema } from '../validators/management.validator.js';

const router = Router();

router.use(authenticate);
router.get('/', authorizeRoles(...INTERNAL_ROLES), riderController.list);
router.get('/:id', authorizeRoles(...INTERNAL_ROLES), riderController.getById);
router.post(
  '/',
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(riderSchema),
  riderController.create
);
router.patch(
  '/:id',
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(riderSchema.partial()),
  riderController.update
);
router.delete('/:id', authorizeRoles(...ADMIN_ROLES), riderController.remove);

export default router;
