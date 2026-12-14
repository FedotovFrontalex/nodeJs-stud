import chalk from 'chalk';
import dedent from 'dedent-js';
import { getLangValue, WEATHER_DICTIONARY } from './storage.service.js';
import type { IWeather } from '../types.js';

const printError = (error: string) => {
	console.log(chalk.bgRed(' ERROR ') + error);
}

const printSuccess = (message: string) => {
	console.log(chalk.bgGreen(' SUCCESS ') + message);
}

const printHelp = () => {
	console.log(dedent(
		`${chalk.bgCyan(' HELP ')}
		Без параметров вывод погоды
		-s [CITY] для установки города
		-t [TOKEN] для установки токена
	`))
}

const printWeather = async (data: IWeather[]) => {
	const lang = await getLangValue();

	data.forEach((item) => {
		const {
			name,
			weather,
			main: {
				temp,
				pressure,
				humidity,
				temp_min,
				temp_max,
			}
		} = item;

		console.log(dedent(`
			${chalk.magenta(`${name} :`)}
			${weather[ 0 ]?.description}
			${chalk.blueBright(`${WEATHER_DICTIONARY.temperature[ lang ]}:`)} ${temp}
			${chalk.blueBright(`${WEATHER_DICTIONARY.minTemperature[ lang ]}:`)} ${temp_min}
			${chalk.blueBright(`${WEATHER_DICTIONARY.maxTemperature[ lang ]}:`)} ${temp_max}
			${chalk.blueBright(`${WEATHER_DICTIONARY.pressure[ lang ]}:`)} ${pressure}
			${chalk.blueBright(`${WEATHER_DICTIONARY.humidity[ lang ]}:`)} ${humidity}
			
		`))
	})
}

export { printError, printSuccess, printHelp, printWeather };