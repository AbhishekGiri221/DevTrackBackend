import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z.enum(['developement', 'production', 'test']).default('developement'),
    PORT: z.coerce.number().int().positive().default(4000),
    // DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
    DB_HOST: z.string().min(1,'DB_HOST is require').default("localhost"),
    DB_USER: z.string().min(1,'DB_HOST is require').default("abhishek"),
    DB_NAME: z.string().min(1,'DB_HOST is require').default("devtrack"),
    DB_PORT: z.coerce.number().int().positive().default(5432),
    JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
    JWT_EXPIRES_IN: z.string().default('7d'),
    CLIENT_URL: z.string().url().default('http://localhost:5173'),
})



const parsed = envSchema.safeParse(process.env);

// console.log(parsed)
if (!parsed.success) {
    console.error("Error encountered while parsing the enviornment variables");

    console.log(parsed);
    for (const issue of parsed.error.issues) {
        console.error(`- ${issue.path.join('.')}: ${issue.message}`);
    }

    process.exit(1);
}

export const env = parsed.data;
export const isProduction = env.NODE_ENV === 'production';