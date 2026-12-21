import { App } from '../src/app';
import { boot } from '../src/main';
import request from 'supertest';

let application: App;

beforeAll(async () => {
	const { app } = await boot;
	application = app;
});

describe('Users e2e', () => {
	it('Регистрация существующего пользователя', async () => {
		const res = await request(application.app).post('/users/register').send({
			email: 'glomer@bk.ru',
			password: 'pass123',
		});

		expect(res.statusCode).toBe(422);
	});

	it('Логин не существующего пользователя', async () => {
		const res = await request(application.app).post('/users/login').send({
			email: 'glomer2@bk.ru',
			password: 'pass123',
		});

		expect(res.statusCode).toBe(401);
	});

	it('Логин существующего пользователя с неверным паролем', async () => {
		const res = await request(application.app).post('/users/login').send({
			email: 'glomer@bk.ru',
			password: 'pass123Wrong',
		});

		expect(res.statusCode).toBe(401);
	});

	it('Логин существующего пользователя с правильным паролем', async () => {
		const res = await request(application.app).post('/users/login').send({
			email: 'glomer@bk.ru',
			password: 'pass123',
		});

		expect(res.body.jwt).not.toBeUndefined();
	});

	it('Получение информации о существующем пользователе с токеном', async () => {
		const loginRes = await request(application.app).post('/users/login').send({
			email: 'glomer@bk.ru',
			password: 'pass123',
		});

		const res = await request(application.app)
			.get('/users/info')
			.set('authorization', `Bearer ${loginRes.body.jwt}`)
			.send();

		expect(res.body.email).toEqual('glomer@bk.ru');
	});

	it('Получение информации о существующем пользователе с невалидным токеном', async () => {
		const loginRes = await request(application.app).post('/users/login').send({
			email: 'glomer@bk.ru',
			password: 'pass123',
		});

		const res = await request(application.app)
			.get('/users/info')
			.set('authorization', `Bearer ${loginRes.body.jwt}1`)
			.send();

		expect(res.statusCode).toBe(401);
	});

	it('Получение информации о существующем пользователе без токена', async () => {
		const res = await request(application.app).get('/users/info').send();

		expect(res.statusCode).toBe(401);
	});
});

afterAll(() => {
	application.close();
});
