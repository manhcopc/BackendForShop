import { Request, Response, NextFunction } from 'express';
import { CREATED, SuccessResponse } from '../core/success.response';
import AccessService from '../services/access.service';

class AccessController {
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      new SuccessResponse({
        message: 'Login successful',
        metadata: await AccessService.login({
          email: req.body.email,
          password: req.body.password,
          refreshToken: req.body.refreshToken
        })
      }).send(res);
    } catch (err) {
      next(err);
    }
  }

  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      new CREATED(
        'Shop created successfully',
        await AccessService.signup({ ...req.body })
      ).send(res);
    } catch (err) {
      next(err);
    }
  }
}

export { AccessController };