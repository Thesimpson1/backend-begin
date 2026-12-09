function readRequiredEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Environment variable ${name} is not defined`);
    }

    return value;
}

class Config {
    static DATABASE_URL: string = readRequiredEnv("DATABASE_URL");
}

export {Config};
