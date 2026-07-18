import { Request, Response } from 'express';
import { VendorsService } from './vendors.service';

export class VendorsController {
  static async getAll(req: Request, res: Response) {
    const vendors = await VendorsService.getAll();
    res.json(vendors);
  }

  static async getById(req: Request, res: Response) {
    const vendor = await VendorsService.getById(req.params.id);
    res.json(vendor);
  }

  static async create(req: Request, res: Response) {
    const vendor = await VendorsService.create(req.body);
    res.status(201).json(vendor);
  }

  static async update(req: Request, res: Response) {
    const vendor = await VendorsService.update(req.params.id, req.body);
    res.json(vendor);
  }

  static async deactivate(req: Request, res: Response) {
    const vendor = await VendorsService.deactivate(req.params.id);
    res.json(vendor);
  }
}
