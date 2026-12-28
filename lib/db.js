import { Pool } from "pg";

// One shared pool, so hot reload doesn't open new connections each time
export const db = globalThis.pool ?? (globalThis.pool = new Pool({ connectionString: process.env.DATABASE_URL }));
