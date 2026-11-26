import { configDotenv } from 'dotenv';
import { drizzle } from 'drizzle-orm/neon-http';
import * as authSchema from './schema/auth-schema.js';
import { relations } from './schema/relations.js';

configDotenv();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const { authRelations } = authSchema;

const userRelations = {
  ...authRelations.user,
  relations: {
    ...authRelations.user.relations,
    ...(relations as any)?.user?.relations,
  },
};

export const finalRelations = { ...authRelations, ...relations, userRelations };

export const db = drizzle(process.env.DATABASE_URL, {
  relations: finalRelations,
});