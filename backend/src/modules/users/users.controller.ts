import { Request, Response } from 'express';
import { UsersService } from './users.service';

export class UsersController {
  static async getAll(req: Request, res: Response) {
    const users = await UsersService.getAll();
    res.json(users);
  }

  static async getById(req: Request, res: Response) {
    const user = await UsersService.getById(req.params.id);
    res.json(user);
  }

  static async update(req: Request, res: Response) {
    const user = await UsersService.update(req.params.id, req.body);
    res.json(user);
  }
}
