import chalk from 'chalk';
import dedent from 'dedent-js';
import { getLangValue, WEATHER_DICTIONARY } from './storage.service.js';

const printError = (error) => {
	console.log(chalk.bgRed(' ERROR ') + error);
}

const printSuccess = (message) => {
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

const printWeather = async (data) => {
	const lang = await getLangValue();

	data.forEach((item) => {
		const {
			name,
			weather: [ {
				description,
				icon,
			} ],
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
			${description}
			${chalk.blueBright(`${WEATHER_DICTIONARY.temperature[ lang ]}:`)} ${temp}
			${chalk.blueBright(`${WEATHER_DICTIONARY.minTemperature[ lang ]}:`)} ${temp_min}
			${chalk.blueBright(`${WEATHER_DICTIONARY.maxTemperature[ lang ]}:`)} ${temp_max}
			${chalk.blueBright(`${WEATHER_DICTIONARY.pressure[ lang ]}:`)} ${pressure}
			${chalk.blueBright(`${WEATHER_DICTIONARY.humidity[ lang ]}:`)} ${humidity}
			
		`))
	})
}

export { printError, printSuccess, printHelp, printWeather };