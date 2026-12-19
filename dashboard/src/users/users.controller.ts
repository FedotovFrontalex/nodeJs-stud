import { NextFunction, Request, Response } from 'express';
import type { ParamsDictionary } from 'express-serve-static-core';
import { BaseController } from '../common/base.controller';
import { inject, injectable } from 'inversify';
import type { ILogger } from '../logger/logger.interface';
import { TYPES } from '../types';
import { IUserController } from './users.interface';
import { UserLoginDTO } from './dto/user-login.dto';
import { UserRegisterDTO } from './dto/user-register.dto';
import type { IUserService } from './users.service.interface';
import { HTTPError } from '../errors/http-error.class';
import { ValidateMiddleware } from '../common/validate.middleware';

@injectable()
export class UserController extends BaseController implements IUserController {
	constructor(
		@inject(TYPES.ILogger) private loggerService: ILogger,
		@inject(TYPES.UserService) private userService: IUserService,
	) {
		super(loggerService);

		this.bindRoutes([
			{
				path: '/login',
				method: 'post',
				func: this.login,
				middlewares: [new ValidateMiddleware(UserLoginDTO)],
			},
			{
				path: '/register',
				method: 'post',
				func: this.register,
				middlewares: [new ValidateMiddleware(UserRegisterDTO)],
			},
		]);
	}

	async login(
		{ body }: Request<ParamsDictionary, unknown, UserLoginDTO>,
		res: Response,
		next: NextFunction,
	): Promise<void> {
		const isValidUser = await this.userService.validateUser(body);
		if (isValidUser) {
			this.ok(res, 'login');
			return;
		}

		this.loggerService.error('error login with ', body);
		return next(new HTTPError(401, 'Ошибка авторизации'));
	}

	async register(
		{ body }: Request<ParamsDictionary, unknown, UserRegisterDTO>,
		res: Response,
		next: NextFunction,
	): Promise<void> {
		const newUser = await this.userService.createUser(body);

		if (!newUser) {
			return next(new HTTPError(422, 'Ощибка создания пользователя'));
		}

		this.loggerService.log('register');

		this.ok(res, { email: newUser.email });
	}
}
