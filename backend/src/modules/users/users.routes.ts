import { Router } from 'express';
import { UsersController } from './users.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/requirePermission.middleware';
import { Role } from '@prisma/client';
import { validate } from '../../middleware/validate.middleware';
import { updateUserSchema } from './users.schemas';
import { asyncHandler } from '../../shared/utils/asyncHandler';

const router = Router();

router.use(authenticate);
router.use(requireRoles([Role.SYSTEM_ADMIN]));

router.get('/', asyncHandler(UsersController.getAll));
router.get('/:id', asyncHandler(UsersController.getById));
router.patch('/:id', validate(updateUserSchema), asyncHandler(UsersController.update));

export default router;
