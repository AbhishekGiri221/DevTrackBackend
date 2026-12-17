import { createApp } from "./app.ts";
import { env } from "./src/config/env.ts";
import pool from "./src/db/pool.ts"

async function main(): Promise<void> {

    try {
        await pool.query(`SELECT 1`);
    } catch (error) {
        console.error("Database connection failed");
        console.log((error as Error).message);
        process.exit(1);
    }

    console.log("came here");
    const server = createApp().listen(env.PORT, () => {
        console.log("listening on port ", env.PORT)
    })

    const shutdown = (signal: string) => {

        console.log(`\n${signal} received, shutting down...`);

        server.close(async () => {
            console.log("Waiting for the process to exit");
            await pool.end();
            process.exit(0);
        })

        setTimeout(() => process.exit(1), 10_000).unref();
    }

    process.on('SIGINT', () => shutdown('SIGNINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
}


process.on('unhandledRejection', (reason) => {
    console.error('Unhandled promise rejection:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err);
    process.exit(1);
});

void main()

