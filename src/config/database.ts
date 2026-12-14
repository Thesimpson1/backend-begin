import {Pool} from "pg";
import {Config} from "./configs.js";

export const pool = new Pool({
    connectionString: Config.DATABASE_URL,
});

export const checkDatabaseConnection = async () => {
    const result = await pool.query("SELECT NOW()");

    return result.rows[0];
};
