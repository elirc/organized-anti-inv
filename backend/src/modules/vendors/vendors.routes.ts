import { Router } from 'express';
import { VendorsController } from './vendors.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/requirePermission.middleware';
import { Role } from '@prisma/client';
import { validate } from '../../middleware/validate.middleware';
import { createVendorSchema, updateVendorSchema } from './vendors.schemas';
import { asyncHandler } from '../../shared/utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(VendorsController.getAll));
router.get('/:id', asyncHandler(VendorsController.getById));

// Only SYSTEM_ADMIN and PURCHASING_MANAGER can mutate vendors
router.use(requireRoles([Role.SYSTEM_ADMIN, Role.PURCHASING_MANAGER]));

router.post('/', validate(createVendorSchema), asyncHandler(VendorsController.create));
router.patch('/:id', validate(updateVendorSchema), asyncHandler(VendorsController.update));
router.delete('/:id', asyncHandler(VendorsController.deactivate));

export default router;
