import { IsEmail, IsString, IsNotEmpty } from 'class-validator';

export class UserLoginDTO {
	@IsEmail({}, { message: 'Неверно указан email' })
	email: string;

	@IsString({ message: 'Не указан пароль' })
	@IsNotEmpty({ message: 'Поле не может быть пустым' })
	password: string;
}
