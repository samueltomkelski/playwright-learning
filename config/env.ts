import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '../.env'),
  quiet: true,
});

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  baseURL: requiredEnvironmentVariable('BASE_URL'),
  standardUsername: requiredEnvironmentVariable('STANDARD_USERNAME'),
  lockedOutUsername: requiredEnvironmentVariable('LOCKED_OUT_USERNAME'),
  saucePassword: requiredEnvironmentVariable('SAUCE_PASSWORD'),
} as const;
