import { Request, Response } from 'express';
import { WarehousesService } from './warehouses.service';

export class WarehousesController {
  static async getAll(req: Request, res: Response) {
    const warehouses = await WarehousesService.getAll();
    res.json(warehouses);
  }

  static async getById(req: Request, res: Response) {
    const warehouse = await WarehousesService.getById(req.params.id);
    res.json(warehouse);
  }

  static async create(req: Request, res: Response) {
    const warehouse = await WarehousesService.create(req.body);
    res.status(201).json(warehouse);
  }

  static async update(req: Request, res: Response) {
    const warehouse = await WarehousesService.update(req.params.id, req.body);
    res.json(warehouse);
  }

  static async deactivate(req: Request, res: Response) {
    const warehouse = await WarehousesService.deactivate(req.params.id);
    res.json(warehouse);
  }
}
