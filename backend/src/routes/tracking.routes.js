import { Router } from 'express';
import * as trackingController from '../controllers/tracking.controller.js';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware.js';
import { trackingLimiter } from '../middleware/rateLimit.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { ALL_ROLES } from '../utils/constants.js';
import { addTrackingEventSchema } from '../validators/shipment.validator.js';

const router = Router();

// Public tracking lookup by tracking number
router.get('/:trackingNumber', trackingLimiter, trackingController.lookup);

// Protected tracking history endpoints
router.get(
  '/history/:shipmentId',
  authenticate,
  authorizeRoles(...ALL_ROLES),
  trackingController.history
);
router.post(
  '/history/:shipmentId',
  authenticate,
  authorizeRoles(...ALL_ROLES),
  validate(addTrackingEventSchema),
  trackingController.addEvent
);

export default router;
