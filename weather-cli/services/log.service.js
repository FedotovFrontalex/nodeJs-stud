import chalk from 'chalk';
import dedent from 'dedent-js';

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

const printWeather = (data) => {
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
			${chalk.blueBright(`Температура:`)} ${temp}
			${chalk.blueBright(`Минимальная темпаратура:`)} ${temp_min}
			${chalk.blueBright(`Максимальная температура:`)} ${temp_max}
			${chalk.blueBright(`Давление:`)} ${pressure}
			${chalk.blueBright(`Влажность:`)} ${humidity}
			
		`))
	})
}

export { printError, printSuccess, printHelp, printWeather };