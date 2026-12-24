import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { validationPipe } from './validation';
import { MessageDomainEntity } from './modules/messages/domain/entities/message.domain-entity';
let app: INestApplication;
beforeAll(async () => {
  const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = module.createNestApplication();
  app.useGlobalPipes(validationPipe);
  await app.init();
  await app.get(DataSource).runMigrations();
});
afterAll(async () => {
  await app?.close();
});
test('expiration is exclusive', () => {
  jest.useFakeTimers();
  try {
    expect(new MessageDomainEntity({ isEnabled: true, expiredAt: new Date() }).isActive()).toBe(
      false,
    );
  } finally {
    jest.useRealTimers();
  }
});
test('message lifecycle and pagination', async () => {
  const api = request(app.getHttpServer());
  for (const fields of [{ is_enabled: 'false' }, { date: 'invalid' }])
    await api
      .post('/messages')
      .send({ message: 'test', ...fields })
      .expect(400);
  for (const fields of [{ is_enabled: false }, { expired_at: '2000-01-01T00:00:00Z' }, {}]) {
    const { body } = await api
      .post('/messages')
      .send({ message: 'test', ...fields })
      .expect(201);
    const active = Object.keys(fields).length === 0;
    expect(body.is_active).toBe(active);
    await api.get('/messages/' + body.id).expect(active ? 200 : 404);
  }
  expect((await api.get('/messages')).body).toHaveLength(3);
  expect((await api.get('/messages/active')).body).toHaveLength(1);
  expect((await api.get('/messages?page=2&limit=1')).body).toHaveLength(1);
  await api.get('/messages?limit=101').expect(400);
  await api.get('/messages/01a0c62b-8b9d-70b3-bd46-67c148009047').expect(200);
});
