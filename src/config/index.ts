import { loadEnvFile } from "node:process";

try {
    loadEnvFile()
} catch {
    // Ignore missing .env; process environment variables can still be provided by runtime.
}

export interface Config {
    databaseUrl: string
}

const config: Config = {
    databaseUrl: process.env.DATABASE_URL || ""
}

export default config;