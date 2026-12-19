import { inject, injectable } from 'inversify';
import { UserLoginDTO } from './dto/user-login.dto';
import { UserRegisterDTO } from './dto/user-register.dto';
import { User } from './user.entity';
import { IUserService } from './users.service.interface';
import type { IConfigService } from '../config/config.service.interface';
import { TYPES } from '../types';
import { ILogger } from '../logger/logger.interface';
import { IUserRepository } from './users.repository.interface';

@injectable()
export class UserService implements IUserService {
	constructor(
		@inject(TYPES.ConfigService) private configService: IConfigService,
		@inject(TYPES.UserRepository) private userRepository: IUserRepository,
		@inject(TYPES.ILogger) private logger: ILogger,
	) {}

	async createUser({ email, name, password }: UserRegisterDTO): Promise<User | null> {
		const existedUser = await this.userRepository.find(email);
		this.logger.log('[UserService] current user: ', existedUser);

		if (existedUser) {
			return null;
		}

		const newUser = new User(email, name);
		const salt = this.configService.get('SALT');
		await newUser.setPassword(password, Number(salt));

		const createdUser = await this.userRepository.createUser(newUser);
		if (createdUser) {
			return newUser;
		}

		return null;
	}

	async validateUser({ email, password }: UserLoginDTO): Promise<boolean> {
		const existedUser = await this.userRepository.find(email);

		if (!existedUser) {
			return false;
		}

		const user = new User(existedUser.email, existedUser.name, existedUser.password);
		return user.comparePassword(password);
	}
}
