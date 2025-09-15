import * as dotenv from 'dotenv';

dotenv.config();

export default () => ({
  server: {
    port: +process.env.PORT || 3000,
    nodeEnvironment: process.env.NODE_ENV,
    baseUrl: process.env.BASE_URL,
  },
  database: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
  test: {
    host: process.env.DB_HOST_TEST || 'localhost',
    port: +process.env.DB_PORT_TEST || 5433,
    username: process.env.DB_USERNAME_TEST || 'test_user',
    password: process.env.$ || 'test_password',
    database: process.env.DB_NAME_TEST || 'test_db',
  },
  sentry: {
    enabled: process.env.SENTRY_ENABLED === 'true',
    dsn: process.env.SENTRY_DSN,
  },
});
