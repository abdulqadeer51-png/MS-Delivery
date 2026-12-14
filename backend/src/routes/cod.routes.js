import { Router } from 'express';
import { codController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { INTERNAL_ROLES, MANAGEMENT_ROLES } from '../utils/constants.js';
import { codUpdateSchema } from '../validators/management.validator.js';

const router = Router();

router.use(authenticate);
router.get('/', authorizeRoles(...INTERNAL_ROLES), codController.list);
router.patch(
  '/:id',
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(codUpdateSchema),
  codController.update
);
router.post('/:id/settle', authorizeRoles(...MANAGEMENT_ROLES), codController.settle);

export default router;
