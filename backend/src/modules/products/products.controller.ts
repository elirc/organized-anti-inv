import { Request, Response } from 'express';
import { ProductsService } from './products.service';

export class ProductsController {
  static async getAll(req: Request, res: Response) {
    const products = await ProductsService.getAll();
    res.json(products);
  }

  static async getById(req: Request, res: Response) {
    const product = await ProductsService.getById(req.params.id);
    res.json(product);
  }

  static async create(req: Request, res: Response) {
    const product = await ProductsService.create(req.body);
    res.status(201).json(product);
  }

  static async update(req: Request, res: Response) {
    const product = await ProductsService.update(req.params.id, req.body);
    res.json(product);
  }

  static async deactivate(req: Request, res: Response) {
    const product = await ProductsService.deactivate(req.params.id);
    res.json(product);
  }
}
