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
import { sign } from 'jsonwebtoken';
import { IConfigService } from '../config/config.service.interface';
import { GuardMiddleware } from '../common/guard.middleware';

@injectable()
export class UserController extends BaseController implements IUserController {
	constructor(
		@inject(TYPES.ILogger) private loggerService: ILogger,
		@inject(TYPES.UserService) private userService: IUserService,
		@inject(TYPES.ConfigService) private configService: IConfigService,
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
			{
				path: '/info',
				method: 'get',
				func: this.info,
				middlewares: [new GuardMiddleware()],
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
			try {
				const jwt = await this.signJWT(body.email, this.configService.get('SECRET'));
				this.ok(res, {
					jwt,
				});
				return;
			} catch (e) {
				this.loggerService.error('error sign jwt ', (e as Error).message);
				return next(new HTTPError(500, 'Ошибка авторизации'));
			}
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

		this.ok(res, { email: newUser.email, name: newUser.name, id: newUser.id });
	}

	async info({ user }: Request, res: Response, _next: NextFunction): Promise<void> {
		const userInfo = await this.userService.getInfo(user);

		if (!userInfo) {
			return _next(new HTTPError(500, 'Не удалось получить данные'));
		}

		this.ok(res, userInfo);
	}

	private signJWT(email: string, secret: string): Promise<string> {
		return new Promise<string>((resolve, reject) => {
			sign(
				{
					email,
					iat: Math.floor(Date.now() / 1000),
				},
				secret,
				{
					algorithm: 'HS256',
				},
				(err, token) => {
					if (err) {
						reject(err);
					}

					resolve(token as string);
				},
			);
		});
	}
}
