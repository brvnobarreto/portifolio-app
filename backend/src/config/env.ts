import "dotenv/config";
import { z } from "zod";

const nodeEnv = process.env.NODE_ENV || "development";
const production = nodeEnv === "production";

const schema = z.object({
  port: z.coerce.number().int().min(1).max(65535).default(3333),
  corsOrigin: z.string().optional(),
  dbHost: z.string().optional(),
  dbPort: z.coerce.number().int().min(1).max(65535).default(3306),
  dbUser: z.string().optional(),
  dbPassword: z.string().optional(),
  dbName: z.string().optional(),
});

const parsed = schema.parse({
  port: process.env.PORT,
  corsOrigin: process.env.CORS_ORIGIN,
  dbHost: process.env.DB_HOST,
  dbPort: process.env.DB_PORT,
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
  dbName: process.env.DB_NAME,
});

const missingProduction = [
  ["CORS_ORIGIN", parsed.corsOrigin],
  ["DB_HOST", parsed.dbHost],
  ["DB_USER", parsed.dbUser],
  ["DB_PASSWORD", parsed.dbPassword],
  ["DB_NAME", parsed.dbName],
].filter(([, value]) => !value || value === "*")
  .map(([name]) => name);

if (production && missingProduction.length > 0) {
  throw new Error(
    `Configuração de produção inválida. Defina: ${missingProduction.join(", ")}.`,
  );
}

export const env = {
  port: parsed.port,
  nodeEnv,
  corsOrigin: parsed.corsOrigin || "*",
  db: {
    host: parsed.dbHost || "localhost",
    port: parsed.dbPort,
    user: parsed.dbUser || "portfolio",
    password: parsed.dbPassword || "portfolio",
    database: parsed.dbName || "portfolio",
  },
};
