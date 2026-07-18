import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { prisma } from '../../db/prisma';

export class AuthController {
  static async register(req: Request, res: Response) {
    const result = await AuthService.register(req.body);
    res.status(201).json(result);
  }

  static async login(req: Request, res: Response) {
    const result = await AuthService.login(req.body);
    res.json(result);
  }

  static async refresh(req: Request, res: Response) {
    const { refreshToken } = req.body;
    const result = await AuthService.refresh(refreshToken);
    res.json(result);
  }

  static async logout(req: Request, res: Response) {
    const { refreshToken } = req.body;
    if (refreshToken) {
      await AuthService.logout(refreshToken);
    }
    res.json({ message: 'Logged out' });
  }

  static async me(req: Request, res: Response) {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, email: true, firstName: true, lastName: true, role: true },
    });
    res.json(user);
  }
}
