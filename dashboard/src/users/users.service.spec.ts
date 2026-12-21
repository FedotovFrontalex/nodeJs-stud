import { Container } from 'inversify';
import { IConfigService } from '../config/config.service.interface';
import { IUserRepository } from './users.repository.interface';
import { IUserService } from './users.service.interface';
import { TYPES } from '../types';
import { UserService } from './users.service';
import { User } from './user.entity';
import { Models } from '../prisma/contract';
import { ILogger } from '../logger/logger.interface';
import { LoggerService } from '../logger/logger.service';

const ConfigServiceMock: IConfigService = {
	get: jest.fn(),
};

const UserRepositoryMock: IUserRepository = {
	createUser: jest.fn(),
	find: jest.fn(),
};

const user = {
	email: 'test@test.ru',
	name: 'Alex',
	password: 'pass123',
};

const container = new Container();
let configService: IConfigService;
let userRepository: IUserRepository;
let userService: IUserService;
let loggerService: ILogger;

beforeAll(() => {
	container.bind<IUserService>(TYPES.UserService).to(UserService);
	container.bind<IConfigService>(TYPES.ConfigService).toConstantValue(ConfigServiceMock);
	container.bind<IUserRepository>(TYPES.UserRepository).toConstantValue(UserRepositoryMock);
	container.bind<ILogger>(TYPES.ILogger).to(LoggerService);

	configService = container.get<IConfigService>(TYPES.ConfigService);
	userRepository = container.get<IUserRepository>(TYPES.UserRepository);
	userService = container.get<IUserService>(TYPES.UserService);
});

describe('User Service', () => {
	it('create user', async () => {
		configService.get = jest.fn().mockReturnValueOnce('1');
		userRepository.createUser = jest.fn().mockImplementationOnce((user: User): Models.User => ({
			name: user.name,
			email: user.email,
			password: user.password,
			id: 1,
		}));

		const createdUser = await userService.createUser({
			email: 'test@test.ru',
			name: 'Alex',
			password: 'pass123',
		});

		expect(createdUser?.email).toEqual('test@test.ru');
		expect(createdUser?.name).toEqual('Alex');
		expect(createdUser?.password).not.toEqual('pass123');
	});

	it('Создание пользователя с существующим email', async () => {
		userRepository.find = jest.fn().mockImplementationOnce((email: string) => ({
			email,
		}));

		const existedUser = await userService.createUser(user);
		expect(existedUser).toBeNull();
	});

	it('валидация не существующего пользоваетеля', async () => {
		const isValidUser = await userService.validateUser({
			email: 'test@test.ru',
			password: 'pass123',
		});

		expect(isValidUser).toBe(false);
	});

	it('валидация существующего пользоваетеля успешна', async () => {
		const existedUser = new User(user.email, user.name);
		await existedUser.setPassword(user.password, 10);

		userRepository.find = jest.fn().mockReturnValueOnce({
			name: existedUser.name,
			email: existedUser.email,
			password: existedUser.password,
			id: 1,
		});

		const isValidUser = await userService.validateUser({
			email: user.email,
			password: user.password,
		});

		expect(isValidUser).toBe(true);
	});

	it('валидация существующего пользоваетеля c неправильным паролем', async () => {
		const existedUser = new User(user.email, user.name);
		await existedUser.setPassword(user.password, 10);

		userRepository.find = jest.fn().mockReturnValueOnce({
			name: existedUser.name,
			email: existedUser.email,
			password: existedUser.password,
			id: 1,
		});

		const isValidUser = await userService.validateUser({
			email: user.email,
			password: user.password + 'wrong',
		});

		expect(isValidUser).toBe(false);
	});

	it('Информация о существующем пользователе', async () => {
		const existedUser = new User(user.email, user.name);
		await existedUser.setPassword(user.password, 10);

		userRepository.find = jest.fn().mockImplementationOnce(() => ({
			name: existedUser.name,
			email: existedUser.email,
			password: existedUser.password,
			id: 1,
		}));

		const userInfo = await userService.getInfo(user.email);

		expect(userInfo?.email).toEqual(existedUser.email);
		expect(userInfo?.name).toEqual(existedUser.name);
		expect(userInfo?.id).toEqual(1);
		expect(userInfo).not.toHaveProperty('password');
	});

	it('Информация о не существующем пользователе', async () => {
		const userInfo = await userService.getInfo(user.email);

		expect(userInfo).toBeNull();
	});
});
