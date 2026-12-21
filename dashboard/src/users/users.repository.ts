import { inject, injectable } from 'inversify';
import { IUserRepository } from './users.repository.interface';
import { TYPES } from '../types';
import { PrismaService } from '../database/prisma.service';
import { User } from './user.entity';
import { ILogger } from '../logger/logger.interface';
import { HTTPError } from '../errors/http-error.class';
import { Models } from '../prisma/contract';

@injectable()
export class UserRepository implements IUserRepository {
	constructor(
		@inject(TYPES.PrismaService) private prismaService: PrismaService,
		@inject(TYPES.ILogger) private logger: ILogger,
	) {}

	async createUser(user: User): Promise<Models.User> {
		try {
			const createdUser = await this.prismaService.client.orm.User.create({
				email: user.email,
				name: user.name,
				password: user.password,
			});
			this.logger.log('[UserRepository] user create successfull');

			return createdUser;
		} catch (e) {
			this.logger.error((e as Error).message);
			throw new HTTPError(402, (e as Error).message);
		}
	}

	async find(email: string): Promise<Models.User | null> {
		const user = await this.prismaService.client.orm.User.where({ email: email }).first();
		return user || null;
	}
}
