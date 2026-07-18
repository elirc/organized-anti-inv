import { Router } from 'express';
import { WarehousesController } from './warehouses.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/requirePermission.middleware';
import { Role } from '@prisma/client';
import { validate } from '../../middleware/validate.middleware';
import { createWarehouseSchema, updateWarehouseSchema } from './warehouses.schemas';
import { asyncHandler } from '../../shared/utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(WarehousesController.getAll));
router.get('/:id', asyncHandler(WarehousesController.getById));

// Only SYSTEM_ADMIN and INVENTORY_MANAGER can mutate warehouses
router.use(requireRoles([Role.SYSTEM_ADMIN, Role.INVENTORY_MANAGER]));

router.post('/', validate(createWarehouseSchema), asyncHandler(WarehousesController.create));
router.patch('/:id', validate(updateWarehouseSchema), asyncHandler(WarehousesController.update));
router.delete('/:id', asyncHandler(WarehousesController.deactivate));

export default router;
