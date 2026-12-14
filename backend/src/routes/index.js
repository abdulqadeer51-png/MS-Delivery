import { Router } from 'express';
import authRoutes from './auth.routes.js';
import branchRoutes from './branch.routes.js';
import codRoutes from './cod.routes.js';
import customerRoutes from './customer.routes.js';
import paymentRoutes from './payment.routes.js';
import reportRoutes from './report.routes.js';
import riderRoutes from './rider.routes.js';
import settingsRoutes from './settings.routes.js';
import shipmentRoutes from './shipment.routes.js';
import staffRoutes from './staff.routes.js';
import trackingRoutes from './tracking.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    service: 'ms-delivery-backend',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/shipments', shipmentRoutes);
router.use('/tracking', trackingRoutes);
router.use('/customers', customerRoutes);
router.use('/branches', branchRoutes);
router.use('/riders', riderRoutes);
router.use('/staff', staffRoutes);
router.use('/cod', codRoutes);
router.use('/payments', paymentRoutes);
router.use('/reports', reportRoutes);
router.use('/settings', settingsRoutes);

export default router;
