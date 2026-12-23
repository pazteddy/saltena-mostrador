import { defineConfig } from "drizzle-kit";

// drizzle-kit corre fuera de Next.js: carga .env.local si existe.
try {
  process.loadEnvFile(".env.local");
} catch {}

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
