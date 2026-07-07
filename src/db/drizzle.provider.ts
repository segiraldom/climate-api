// drizzle.provider.ts
// Este archivo configura la conexión a PostgreSQL usando Drizzle ORM.
// Drizzle es un ORM liviano que traduce funciones de TypeScript a SQL.

import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema';

// Creamos un pool de conexiones usando variables de entorno
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'climate_db',
});

// Instancia de Drizzle lista para usar en los servicios
export const db = drizzle(pool, { schema });