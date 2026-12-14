import * as mgmtService from '../services/management.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function buildCrudController(table, label, codeConfig = null) {
  return {
    list: asyncHandler(async (req, res) => {
      const items = await mgmtService.listResource(table, { filters: req.query });
      res.status(200).json({ success: true, data: items });
    }),
    getById: asyncHandler(async (req, res) => {
      const item = await mgmtService.getResourceById(table, req.params.id, label);
      res.status(200).json({ success: true, data: item });
    }),
    create: asyncHandler(async (req, res) => {
      const created = await mgmtService.createResource(table, req.body, req.user, codeConfig);
      res.status(201).json({ success: true, data: created });
    }),
    update: asyncHandler(async (req, res) => {
      const updated = await mgmtService.updateResource(
        table,
        req.params.id,
        req.body,
        req.user,
        label
      );
      res.status(200).json({ success: true, data: updated });
    }),
    remove: asyncHandler(async (req, res) => {
      const result = await mgmtService.deleteResource(table, req.params.id, req.user, label);
      res.status(200).json({ success: true, data: result });
    }),
  };
}

export const customerController = buildCrudController('customers', 'Customer', {
  field: 'customer_code',
  prefix: 'CUS',
});

export const branchController = buildCrudController('branches', 'Branch');

export const riderController = buildCrudController('riders', 'Rider', {
  field: 'rider_code',
  prefix: 'RID',
});

export const staffController = buildCrudController('staff', 'Staff member', {
  field: 'staff_code',
  prefix: 'STF',
});

export const codController = {
  list: asyncHandler(async (req, res) => {
    const items = await mgmtService.listResource('cod_transactions', { filters: req.query });
    res.status(200).json({ success: true, data: items });
  }),
  update: asyncHandler(async (req, res) => {
    const updated = await mgmtService.updateResource(
      'cod_transactions',
      req.params.id,
      req.body,
      req.user,
      'COD transaction'
    );
    res.status(200).json({ success: true, data: updated });
  }),
  settle: asyncHandler(async (req, res) => {
    const result = await mgmtService.settleCodTransaction(req.params.id, req.user);
    res.status(200).json({ success: true, data: result });
  }),
};

export const paymentController = {
  list: asyncHandler(async (req, res) => {
    const items = await mgmtService.listResource('payments', { filters: req.query });
    res.status(200).json({ success: true, data: items });
  }),
  create: asyncHandler(async (req, res) => {
    const created = await mgmtService.createResource(
      'payments',
      { ...req.body, recorded_by: req.user.id },
      req.user,
      { field: 'transaction_reference', prefix: 'TXN' }
    );
    res.status(201).json({ success: true, data: created });
  }),
};

export const reportController = {
  summary: asyncHandler(async (_req, res) => {
    const summary = await mgmtService.getReportsSummary();
    res.status(200).json({ success: true, data: summary });
  }),
};

export const settingsController = {
  get: asyncHandler(async (_req, res) => {
    const data = await mgmtService.getWebsiteSettings();
    res.status(200).json({ success: true, data });
  }),
  update: asyncHandler(async (req, res) => {
    const data = await mgmtService.updateWebsiteSettings(req.body, req.user);
    res.status(200).json({ success: true, data });
  }),
};
