import { prisma } from '../../db/prisma';
import { AppError } from '../../shared/errors/AppError';

export class ProductsService {
  static async getAll() {
    return prisma.product.findMany();
  }

  static async getById(id: string) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new AppError('PRODUCT_NOT_FOUND', 404);
    return product;
  }

  static async create(data: any) {
    const existing = await prisma.product.findUnique({ where: { sku: data.sku } });
    if (existing) throw new AppError('PRODUCT_SKU_EXISTS', 400);

    return prisma.product.create({ data });
  }

  static async update(id: string, data: any) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new AppError('PRODUCT_NOT_FOUND', 404);

    return prisma.product.update({ where: { id }, data });
  }

  static async deactivate(id: string) {
    // Soft delete / deactivate
    return prisma.product.update({ where: { id }, data: { isActive: false } });
  }
}
