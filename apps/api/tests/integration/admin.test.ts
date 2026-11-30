import Fastify from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { registerPlugins } from '../../src/plugins/index.js';
import { registerRoutes } from '../../src/routes/index.js';
import { prisma } from './setup.js';

async function createApp() {
  const app = Fastify({
    logger: false,
    ajv: { customOptions: { coerceTypes: 'array' } },
  });
  await registerPlugins(app);
  await registerRoutes(app);
  await app.ready();
  return app;
}

async function createAuthedAdmin(app: Awaited<ReturnType<typeof createApp>>) {
  const email = `admin-${Date.now()}@example.com`;
  const signup = await app.inject({
    method: 'POST',
    url: '/auth/signup',
    payload: { email, password: 'password123', role: 'ADMIN' },
  });
  expect(signup.statusCode).toBe(201);
  const token = signup.cookies.find((c) => c.name === 'accessToken')?.value ?? '';
  await prisma.user.update({ where: { email }, data: { emailVerified: true } });
  return { id: '', email, token };
}

async function seedWaitlistEntry(
  email: string,
  consent: boolean,
  source?: string,
  archetype?: string
) {
  return prisma.waitlistEntry.create({
    data: { email, consent, source, archetype },
  });
}

describe('Admin Waitlist Export Integration Tests', () => {
  let app: Awaited<ReturnType<typeof createApp>>;

  beforeAll(async () => {
    app = await createApp();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('authorization', () => {
    it('rejects unauthenticated GET /admin/waitlist/export', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
      });
      expect(response.statusCode).toBe(401);
    });

    it('forbids MOM from GET /admin/waitlist/export', async () => {
      const mom = await createAuthedAdmin(app);
      await prisma.user.update({ where: { email: mom.email }, data: { role: 'MOM' } });
      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: mom.token }],
      });
      expect(response.statusCode).toBe(403);
    });

    it('allows ADMIN to GET /admin/waitlist/export', async () => {
      const admin = await createAuthedAdmin(app);
      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      expect(response.headers['content-type']).toContain('text/csv');
    });
  });

  describe('export content', () => {
    it('returns CSV with consented entries by default (excludes non-consented)', async () => {
      const admin = await createAuthedAdmin(app);
      await seedWaitlistEntry('consented@example.com', true, 'web', 'new_mom');
      await seedWaitlistEntry('not-consented@example.com', false, 'web', 'new_mom');

      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      const body = response.body;
      expect(body).toContain('email,consent,captured_at,source,id');
      expect(body).toContain('consented@example.com');
      expect(body).not.toContain('not-consented@example.com');
    });

    it('CSV columns match spec: email, consent, captured_at, source, id', async () => {
      const admin = await createAuthedAdmin(app);
      await seedWaitlistEntry('alice@example.com', true, 'web', 'new_mom');

      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      const headerLine = response.body.split('\n')[0];
      expect(headerLine).toBe('email,consent,captured_at,source,id');
    });

    it('filters by consentFlag=true', async () => {
      const admin = await createAuthedAdmin(app);
      await seedWaitlistEntry('consented@example.com', true, 'web', 'new_mom');
      await seedWaitlistEntry('not-consented@example.com', false, 'web', 'new_mom');

      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export?consentFlag=true',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      const body = response.body;
      expect(body).toContain('consented@example.com');
      expect(body).not.toContain('not-consented@example.com');
    });

    it('filters by consentFlag=false (includes non-consented)', async () => {
      const admin = await createAuthedAdmin(app);
      await seedWaitlistEntry('consented@example.com', true, 'web', 'new_mom');
      await seedWaitlistEntry('not-consented@example.com', false, 'web', 'new_mom');

      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export?consentFlag=false',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      const body = response.body;
      expect(body).toContain('not-consented@example.com');
      expect(body).not.toContain('consented@example.com');
    });

    it('returns empty CSV when no entries match filter', async () => {
      const admin = await createAuthedAdmin(app);
      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export?consentFlag=true',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      expect(response.body).toContain('email,consent,captured_at,source,id');
    });

    it('sets attachment content-disposition header', async () => {
      const admin = await createAuthedAdmin(app);
      const response = await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });
      expect(response.statusCode).toBe(200);
      expect(response.headers['content-disposition']).toContain('attachment');
      expect(response.headers['content-disposition']).toContain('.csv');
    });

    it('audit logs the export action', async () => {
      const admin = await createAuthedAdmin(app);
      await seedWaitlistEntry('consented@example.com', true, 'web', 'new_mom');

      await app.inject({
        method: 'GET',
        url: '/admin/waitlist/export',
        cookies: [{ name: 'accessToken', value: admin.token }],
      });

      const auditLogs = await prisma.auditLog.findMany({
        where: { action: 'WAITLIST_EXPORT', resource: 'waitlist_entry' },
      });
      expect(auditLogs.length).toBeGreaterThan(0);
      const log = auditLogs[0];
      expect(log.metadata as Record<string, unknown>).toHaveProperty('rowCount');
      expect(log.metadata as Record<string, unknown>).toHaveProperty('consentFilter');
    });
  });
});
