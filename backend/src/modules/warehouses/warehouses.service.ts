import { prisma } from '../../db/prisma';
import { AppError } from '../../shared/errors/AppError';

export class WarehousesService {
  static async getAll() {
    return prisma.warehouse.findMany();
  }

  static async getById(id: string) {
    const warehouse = await prisma.warehouse.findUnique({ where: { id } });
    if (!warehouse) throw new AppError('WAREHOUSE_NOT_FOUND', 404);
    return warehouse;
  }

  static async create(data: any) {
    const existing = await prisma.warehouse.findUnique({ where: { code: data.code } });
    if (existing) throw new AppError('WAREHOUSE_CODE_EXISTS', 400);

    return prisma.warehouse.create({ data });
  }

  static async update(id: string, data: any) {
    const warehouse = await prisma.warehouse.findUnique({ where: { id } });
    if (!warehouse) throw new AppError('WAREHOUSE_NOT_FOUND', 404);

    if (data.code && data.code !== warehouse.code) {
      const existing = await prisma.warehouse.findUnique({ where: { code: data.code } });
      if (existing) throw new AppError('WAREHOUSE_CODE_EXISTS', 400);
    }

    return prisma.warehouse.update({ where: { id }, data });
  }

  static async deactivate(id: string) {
    // Soft delete / deactivate
    return prisma.warehouse.update({ where: { id }, data: { isActive: false } });
  }
}
