import { AppModule } from '@/app.module';
import { loadFixtures } from '../../../../../data/utils/fixtures-loader.util';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { join, normalize } from 'path';
import * as request from 'supertest';
import * as dotenv from 'dotenv';

dotenv.config();

describe('UserController', () => {
  let app: INestApplication;
  jest.setTimeout(30000);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
      providers: [],
    }).compile();

    const dataSourcePath = normalize(
      join(
        __dirname,
        '../../../../configuration/database/orm/data-source.configuration.ts',
      ),
    ).replace(/\\/g, '/');

    await loadFixtures(
      join(__dirname, 'fixture').replace(/\\/g, '/'),
      dataSourcePath,
    )
      .then(() => {
        console.log('Fixtures are successfully loaded.');
      })
      .catch((e: unknown) => {
        console.log('Error loading fixtures:', e);
      });

    app = moduleRef.createNestApplication();

    await app.init();
  }, 30000);

  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  describe('GET /user', () => {
    it('should get all users', async () => {
      const response = await request(app.getHttpServer()).get('/user');

      expect(response.status).toBe(200);
      expect(response.body).toEqual([
        {
          id: 'd3f29d5a-6f7b-4aeb-99c5-123456789abc',
          name: 'John Doe',
          email: 'johndoe@example.com',
          createdAt: expect.any(String),
          updatedAt: expect.any(String),
          deletedAt: null,
        },
        {
          id: 'd3f29d5a-6f7b-4aeb-99c5-123456789def',
          name: 'Jane Doe',
          email: 'janedoe@example.com',
          createdAt: expect.any(String),
          updatedAt: expect.any(String),
          deletedAt: null,
        },
      ]);
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
