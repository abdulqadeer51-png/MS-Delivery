import { Router } from 'express';
import { paymentController } from '../controllers/management.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { MANAGEMENT_ROLES } from '../utils/constants.js';
import { paymentSchema } from '../validators/management.validator.js';

const router = Router();

router.use(authenticate);
router.get('/', authorizeRoles(...MANAGEMENT_ROLES), paymentController.list);
router.post(
  '/',
  authorizeRoles(...MANAGEMENT_ROLES),
  validate(paymentSchema),
  paymentController.create
);

export default router;
