import { SqliteClient } from '@prisma/orm-sqlite/runtime';
import { Contract } from '../prisma/contract';
import { db } from '../prisma/db';
import { inject, injectable } from 'inversify';
import { TYPES } from '../types';
import type { ILogger } from '../logger/logger.interface';

@injectable()
export class PrismaService {
	client: SqliteClient<Contract>;

	constructor(@inject(TYPES.ILogger) private logger: ILogger) {
		this.client = db;
	}

	async connect(): Promise<void> {
		try {
			await this.client.connect();
			this.logger.log('[PrismaService] connect successfull');
		} catch (e) {
			this.logger.error('[PrismaService] connect error', (e as Error).message);
		}
	}

	async disconnect(): Promise<void> {
		try {
			await this.client.close();
			this.logger.log('[PrismaService] disconnect successfull');
		} catch (e) {
			this.logger.error('[PrismaService] disconnect error', (e as Error).message);
		}
	}
}
