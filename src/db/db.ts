import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import { prayerTimes } from './schema';
export const db = drizzle(process.env.PG_URL, { schema: { prayerTimes } });
