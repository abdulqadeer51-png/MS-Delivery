import * as shipmentService from '../services/shipment.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const lookup = asyncHandler(async (req, res) => {
  const result = await shipmentService.trackShipmentByNumber(req.params.trackingNumber);
  res.status(200).json({ success: true, data: result });
});

export const history = asyncHandler(async (req, res) => {
  const events = await shipmentService.getTrackingHistory(req.params.shipmentId);
  res.status(200).json({ success: true, data: events });
});

export const addEvent = asyncHandler(async (req, res) => {
  const event = await shipmentService.addTrackingEvent(
    req.params.shipmentId,
    req.body,
    req.user
  );
  res.status(201).json({ success: true, data: event });
});
