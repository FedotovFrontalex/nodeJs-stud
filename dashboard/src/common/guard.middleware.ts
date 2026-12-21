import { Request, Response, NextFunction } from 'express';
import { IMiddleware } from './middleware.interface';
import { HTTPError } from '../errors/http-error.class';

export class GuardMiddleware implements IMiddleware {
	constructor() {}

	execute(req: Request, res: Response, next: NextFunction): void {
		if (req.user?.length) {
			next();
		} else {
			throw new HTTPError(401, 'Вы не авторизованы');
		}
	}
}
