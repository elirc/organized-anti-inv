import { Router } from 'express';
import { ProductsController } from './products.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/requirePermission.middleware';
import { Role } from '@prisma/client';
import { validate } from '../../middleware/validate.middleware';
import { createProductSchema, updateProductSchema } from './products.schemas';
import { asyncHandler } from '../../shared/utils/asyncHandler';

const router = Router();

router.use(authenticate);

router.get('/', asyncHandler(ProductsController.getAll));
router.get('/:id', asyncHandler(ProductsController.getById));

// Only SYSTEM_ADMIN, INVENTORY_MANAGER, and PURCHASING_MANAGER can mutate products
router.use(requireRoles([Role.SYSTEM_ADMIN, Role.INVENTORY_MANAGER, Role.PURCHASING_MANAGER]));

router.post('/', validate(createProductSchema), asyncHandler(ProductsController.create));
router.patch('/:id', validate(updateProductSchema), asyncHandler(ProductsController.update));
router.delete('/:id', asyncHandler(ProductsController.deactivate));

export default router;
