import { homedir } from 'os';
import { join } from 'path';
import { promises } from 'fs';

const FILE_NAME = 'weather-data.json';
const FILE_PATH = join(homedir(), FILE_NAME);

interface IStorage {
	token?: string;
	city?: string[];
	lang?: string;
}

type KEY = keyof IStorage;

const enum TOKEN_DICTIONARY {
	token = 'token',
	city = 'city',
	lang = 'lang',
}

const WEATHER_DICTIONARY = {
	temperature: { ru: 'Темпераpтура', en: 'tempreture' },
	minTemperature: { ru: 'Минимальная темпаратура', en: 'min tempreture' },
	maxTemperature: { ru: 'Максимальная температура', en: 'max temperature' },
	pressure: { ru: 'Давление', en: 'presuure' },
	humidity: { ru: 'Влажность', en: 'humidity' },
}

const saveKeyValue = async (key: TOKEN_DICTIONARY, value: string | string[]) => {
	let data: IStorage = {};

	if (await isExist(FILE_PATH)) {
		const file = await promises.readFile(FILE_PATH);

		data = JSON.parse(file.toString());
	}

	if (key === TOKEN_DICTIONARY.city && Array.isArray(value)) {
		data[ 'city' ] = value;
	}

	if (key !== TOKEN_DICTIONARY.city && typeof value === 'string') {
		data[ key ] = value;
	}

	await promises.writeFile(FILE_PATH, JSON.stringify(data));
}

const isExist = async (filePath: string) => {
	try {
		await promises.stat(filePath);
		return true;
	} catch (e) {
		return false;
	}
}

const getKeyValue = async (key: KEY) => {
	if (await isExist(FILE_PATH)) {
		const file = await promises.readFile(FILE_PATH);
		const data = JSON.parse(file.toString());
		return data[ key ];
	}

	return undefined;
}

const getLangValue = async (): Promise<'ru' | 'en'> => {
	if (await isExist(FILE_PATH)) {
		const file = await promises.readFile(FILE_PATH);
		if (typeof file === 'string') {
			const data = JSON.parse(file);
			return data.lang || 'ru';
		}
	}

	return 'ru';
}

export { saveKeyValue, getKeyValue, getLangValue, TOKEN_DICTIONARY, WEATHER_DICTIONARY };