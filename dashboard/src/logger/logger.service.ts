import { Logger } from 'tslog';
import { ILogger } from './logger.interface';
import { injectable } from 'inversify';

@injectable()
export class LoggerService implements ILogger {
	private logger: Logger<unknown>;

	constructor() {
		this.logger = new Logger({
			pretty: {
				template: '[{{dateIsoStr}} {{logLevelName}}{{name}}]\t',
				errorTemplate: '\n{{errorName}} {{errorMessage}}\nstack:\n{{errorStack}}',
				errorStackTemplate: '  • {{fileName}}\t{{method}}\n\t{{filePathWithLine}}',
				style: true,
				timeZone: 'UTC',
				styles: {
					logLevelName: {
						'*': ['bold', 'black', 'bgWhiteBright', 'dim'],
						SILLY: ['bold', 'white'],
						DEBUG: ['bold', 'green'],
						INFO: ['bold', 'blue'],
						WARN: ['bold', 'yellow'],
						ERROR: ['bold', 'red'],
						FATAL: ['bold', 'redBright'],
					},
					name: ['white', 'bold'],
				},
			},
		});
	}

	log(message: string, ...args: unknown[]): void {
		this.logger.info(message, ...args);
	}

	error(message: string, ...args: unknown[]): void {
		this.logger.error(message, ...args);
	}

	warn(message: string, ...args: unknown[]): void {
		this.logger.warn(message, ...args);
	}
}
