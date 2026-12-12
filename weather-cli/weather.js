#!/usr/bin/env node
import axios from 'axios';
import { getArgs } from './helpers/args.js';
import { getWeather } from './services/api.service.js';
import { printError, printSuccess, printHelp, printWeather } from './services/log.service.js';
import { saveKeyValue, TOKEN_DICTIONARY, getKeyValue } from './services/storage.service.js';

const saveToken = async (token) => {
	if (!token.length) {
		printError('Не передан токен');
		return;
	}
	try {
		await saveKeyValue(TOKEN_DICTIONARY.token, token);
		printSuccess('Токен сохранен');
	} catch (e) {
		printError(e.message);
	}
}

const saveCity = async (city) => {
	if (!city.length) {
		printError('Не передан город');
		return;
	}
	try {
		const cityArray = city.split(',').filter((item) => item?.length);
		await saveKeyValue(TOKEN_DICTIONARY.city, cityArray);
		printSuccess('Город сохранен');
	} catch (e) {
		printError(e.message);
	}
}

const saveLang = async (lang) => {
	if (!lang.length) {
		printError('Не переданы языковые настройки');
		return;
	}

	if (![ 'ru', 'en' ].includes(lang)) {
		printError(`${lang} не поддерживается. Будет использован язык по умолчанию`);
		return;
	}

	try {
		await saveKeyValue(TOKEN_DICTIONARY.lang, lang);
		printSuccess('Язык сохранен');
	} catch (e) {
		printError(e.message);
	}
}


const getForcast = async () => {
	try {
		const city = process.env.CITY ?? await getKeyValue(TOKEN_DICTIONARY.city);
		const weatherData = await getWeather(city);
		const successed = [];
		const failed = [];

		weatherData.forEach((item, idx) => {
			if (item.status === 'fulfilled') {
				successed.push(item?.value?.data);
			} else {
				if (item?.reason?.status === 401) {
					throw new Error('Неверно указан токен')
				}

				failed.push(city[ idx ])
			}
		})

		printError(`Неверно указаны города: ${failed.join(', ')}`);

		return successed;
	} catch (e) {
		if (e?.response?.status === 404) {
			printError('Неверно указан город');
			return;
		}

		if (e?.response?.status === 401) {
			printError('Неверно указан токен');
			return;
		}

		printError(e.message);
	}

}

const initCLI = async () => {
	const args = getArgs(process.argv);

	if (args.h) {
		return printHelp();
	}

	if (args.s) {
		return saveCity(args.s);
	}

	if (args.t) {
		return saveToken(args.t);
	}

	if (args.l) {
		return saveLang(args.l);
	}

	const weather = await getForcast();
	weather?.length && printWeather(weather);
}

initCLI()