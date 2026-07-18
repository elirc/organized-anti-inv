import { prisma } from '../../db/prisma';
import { AppError } from '../../shared/errors/AppError';

export class VendorsService {
  static async getAll() {
    return prisma.vendor.findMany();
  }

  static async getById(id: string) {
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) throw new AppError('VENDOR_NOT_FOUND', 404);
    return vendor;
  }

  static async create(data: any) {
    return prisma.vendor.create({ data });
  }

  static async update(id: string, data: any) {
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) throw new AppError('VENDOR_NOT_FOUND', 404);

    return prisma.vendor.update({ where: { id }, data });
  }

  static async deactivate(id: string) {
    // Soft delete / deactivate
    return prisma.vendor.update({ where: { id }, data: { isActive: false } });
  }
}
