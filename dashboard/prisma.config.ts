import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-sqlite/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: "file:./dev.db"//process.env['DATABASE_URL']!,
    },
  }),
});
