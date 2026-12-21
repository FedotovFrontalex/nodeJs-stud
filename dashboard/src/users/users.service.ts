import { inject, injectable } from 'inversify';
import { UserLoginDTO } from './dto/user-login.dto';
import { UserRegisterDTO } from './dto/user-register.dto';
import { User } from './user.entity';
import { IUserService } from './users.service.interface';
import type { IConfigService } from '../config/config.service.interface';
import { TYPES } from '../types';
import { ILogger } from '../logger/logger.interface';
import { IUserRepository } from './users.repository.interface';
import { IUserInfo } from './dto/user-info';
import { Models } from '../prisma/contract';

@injectable()
export class UserService implements IUserService {
	constructor(
		@inject(TYPES.ConfigService) private configService: IConfigService,
		@inject(TYPES.UserRepository) private userRepository: IUserRepository,
		@inject(TYPES.ILogger) private logger: ILogger,
	) {}

	async createUser({ email, name, password }: UserRegisterDTO): Promise<Models.User | null> {
		const existedUser = await this.userRepository.find(email);
		this.logger.log('[UserService] current user: ', existedUser);

		if (existedUser) {
			return null;
		}

		const newUser = new User(email, name);
		const salt = this.configService.get('SALT');
		await newUser.setPassword(password, Number(salt));

		return await this.userRepository.createUser(newUser);
	}

	async validateUser({ email, password }: UserLoginDTO): Promise<boolean> {
		const existedUser = await this.userRepository.find(email);

		if (!existedUser) {
			return false;
		}

		const user = new User(existedUser.email, existedUser.name, existedUser.password);
		return user.comparePassword(password);
	}

	async getInfo(email: string): Promise<IUserInfo | null> {
		const user = await this.userRepository.find(email);

		if (!user) {
			return null;
		}

		return {
			email: user.email,
			id: user.id,
			name: user.name,
		};
	}
}
