import { env } from '../config/env';

export const users = {
  standard: {
    username: env.standardUsername,
    password: env.saucePassword,
  },
  invalid: {
    username: 'invalid_user',
    password: 'invalid_password',
  },
  lockedOut: {
    username: env.lockedOutUsername,
    password: env.saucePassword,
  },
} as const;
