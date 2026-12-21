import { Models } from '../prisma/contract';
import { IUserInfo } from './dto/user-info';
import { UserLoginDTO } from './dto/user-login.dto';
import { UserRegisterDTO } from './dto/user-register.dto';
import { User } from './user.entity';

export interface IUserService {
	createUser: (dto: UserRegisterDTO) => Promise<Models.User | null>;
	validateUser: (dto: UserLoginDTO) => Promise<boolean>;
	getInfo: (email: string) => Promise<IUserInfo | null>;
}
