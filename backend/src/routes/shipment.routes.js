import { Router } from 'express';
import * as shipmentController from '../controllers/shipment.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ADMIN_ROLES, ALL_ROLES, INTERNAL_ROLES } from '../utils/constants.js';
import {
  assignRiderSchema,
  createShipmentSchema,
  deliveryAttemptSchema,
  updateShipmentSchema,
} from '../validators/shipment.validator.js';

const router = Router();

// Public online booking endpoint
router.post('/book', validate(createShipmentSchema), shipmentController.create);

// Protected Shipment CRUD & Operations
router.get('/', authenticate, authorizeRoles(...ALL_ROLES), shipmentController.list);
router.get('/:id', authenticate, authorizeRoles(...ALL_ROLES), shipmentController.getById);
router.post(
  '/',
  authenticate,
  authorizeRoles(...INTERNAL_ROLES),
  validate(createShipmentSchema),
  shipmentController.create
);
router.patch(
  '/:id',
  authenticate,
  authorizeRoles(...ALL_ROLES),
  validate(updateShipmentSchema),
  shipmentController.update
);
router.delete(
  '/:id',
  authenticate,
  authorizeRoles(...ADMIN_ROLES),
  shipmentController.remove
);
router.post(
  '/:id/assign-rider',
  authenticate,
  authorizeRoles(...INTERNAL_ROLES),
  validate(assignRiderSchema),
  shipmentController.assignRider
);
router.post(
  '/:id/delivery-attempts',
  authenticate,
  authorizeRoles(...ALL_ROLES),
  validate(deliveryAttemptSchema),
  shipmentController.recordAttempt
);

export default router;
