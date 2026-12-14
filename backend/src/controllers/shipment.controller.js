import * as shipmentService from '../services/shipment.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const list = asyncHandler(async (req, res) => {
  const result = await shipmentService.listShipments(req.query);
  res.status(200).json({ success: true, ...result });
});

export const getById = asyncHandler(async (req, res) => {
  const shipment = await shipmentService.getShipmentById(req.params.id);
  res.status(200).json({ success: true, data: shipment });
});

export const create = asyncHandler(async (req, res) => {
  const shipment = await shipmentService.createShipment(req.body, req.user || null);
  res.status(201).json({ success: true, data: shipment });
});

export const update = asyncHandler(async (req, res) => {
  const updated = await shipmentService.updateShipment(req.params.id, req.body, req.user);
  res.status(200).json({ success: true, data: updated });
});

export const remove = asyncHandler(async (req, res) => {
  const result = await shipmentService.deleteShipment(req.params.id, req.user);
  res.status(200).json({ success: true, data: result });
});

export const assignRider = asyncHandler(async (req, res) => {
  const assignment = await shipmentService.assignRiderToShipment(
    req.params.id,
    req.body,
    req.user
  );
  res.status(201).json({ success: true, data: assignment });
});

export const recordAttempt = asyncHandler(async (req, res) => {
  const attempt = await shipmentService.recordDeliveryAttempt(
    req.params.id,
    req.body,
    req.user
  );
  res.status(201).json({ success: true, data: attempt });
});
