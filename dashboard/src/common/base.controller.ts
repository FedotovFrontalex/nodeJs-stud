import { Response, Router } from 'express';
import { IRoute } from './route.interface';
import type { ILogger } from '../logger/logger.interface';
import { injectable } from 'inversify';
import { IBaseController } from './base.controller.interface';

@injectable()
export abstract class BaseController implements IBaseController {
	private readonly _router: Router;

	constructor(private logger: ILogger) {
		this._router = Router();
	}

	get router(): Router {
		return this._router;
	}

	send<T>(res: Response, code: number, message: T): Response {
		res.type('application/json');
		return res.status(code).json(message);
	}

	ok<T>(res: Response, message: T): Response {
		return this.send<T>(res, 200, message);
	}

	created(res: Response): Response {
		return res.sendStatus(201);
	}

	protected bindRoutes(routes: IRoute[]): void {
		for (const route of routes) {
			this.logger.log(`[${route.method}] ${route.path}`);
			const middleware = route.middlewares?.map((m) => m.execute.bind(m));
			const handler = route.func.bind(this);
			const pipeline = middleware ? [...middleware, handler] : handler;
			this.router[route.method](route.path, pipeline);
		}
	}
}
