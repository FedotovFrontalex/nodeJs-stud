import { Request, Response, NextFunction } from 'express';
import { IMiddleware } from './middleware.interface';
import { ClassConstructor, plainToClass } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';

export class ValidateMiddleware implements IMiddleware {
	constructor(private classToValidate: ClassConstructor<object>) {}

	execute({ body }: Request, res: Response, next: NextFunction): void {
		const instance = plainToClass(this.classToValidate, body);
		validate(instance).then((errors) => {
			if (errors.length) {
				res.status(422).send(normalizeErrors(errors));
			} else {
				next();
			}
		});
	}
}

const normalizeErrors = (err: ValidationError[]): Record<string, string[]> => {
	return err.reduce((acc: Record<string, string[]>, item: ValidationError) => {
		const key = item.property;
		acc[key] = [];

		if (item.constraints) {
			const constraints = item.constraints;
			Object.keys(constraints).forEach((constraintsKey) => {
				if (constraints[constraintsKey]) {
					acc[key]?.push(constraints[constraintsKey]);
				}
			});
		}
		return acc;
	}, {});
};
