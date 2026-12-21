import { Models } from '../prisma/contract';
import { User } from './user.entity';

export interface IUserRepository {
	createUser: (user: User) => Promise<Models.User>;
	find: (email: string) => Promise<Models.User | null>;
}
