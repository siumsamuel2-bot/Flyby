import { Role } from '@firstweeks/shared';
import type { FastifyInstance, FastifyReply } from 'fastify';
import { authenticate, authorize } from '../middleware/auth.js';
import { prisma } from '../utils/prisma.js';

interface WaitlistExportRow {
  id: string;
  email: string;
  consent: boolean;
  capturedAt: string;
  source: string | null;
}

interface ScreeningSubmissionRow {
  id: string;
  fwId: string;
  consented: boolean;
  consentedAt: string | null;
  eligible: boolean;
  disqualified: boolean;
  disqualifyReason: string | null;
  holdQueue: boolean;
  safetyFlag: boolean;
  safetyPanelShown: boolean;
  humanReviewFlag: boolean;
  reviewDueAt: string | null;
  sameDayCall: boolean;
  piNotified: boolean;
  source: string | null;
  createdAt: string;
}

function escapeCsvField(value: string): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function toCsv(entries: WaitlistExportRow[]): string {
  const headers = ['email', 'consent', 'captured_at', 'source', 'id'];
  const rows = entries.map((e) =>
    [e.email, String(e.consent), e.capturedAt, e.source ?? '', e.id].map(escapeCsvField).join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export async function adminRoutes(app: FastifyInstance) {
  app.get<{ Querystring: { consentFlag?: string; format?: string } }>(
    '/admin/waitlist/export',
    {
      preHandler: [authenticate(), authorize(Role.ADMIN)],
    },
    async (request, reply: FastifyReply) => {
      const consentFlag = request.query.consentFlag;
      // Default: exclude non-consented rows (only consented). Explicit false includes non-consented.
      const includeConsented = consentFlag !== 'false';
      const where: Record<string, unknown> = { consent: includeConsented };

      const entries = await prisma.waitlistEntry.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        select: { id: true, email: true, consent: true, source: true, createdAt: true },
      });

      const rows: WaitlistExportRow[] = entries.map((e) => ({
        id: e.id,
        email: e.email,
        consent: e.consent,
        capturedAt: e.createdAt.toISOString(),
        source: e.source,
      }));

      const csv = toCsv(rows);

      // Audit log the export action (who, when, row count)
      const user = request.user as { id: string } | undefined;
      await prisma.auditLog.create({
        data: {
          userId: user?.id ?? null,
          action: 'WAITLIST_EXPORT',
          resource: 'waitlist_entry',
          metadata: {
            consentFilter: includeConsented,
            rowCount: rows.length,
            exportedAt: new Date().toISOString(),
          },
        },
      });

      const filename = `waitlist-export-${new Date().toISOString().split('T')[0]}.csv`;

      return reply
        .header('Content-Disposition', `attachment; filename="${filename}"`)
        .type('text/csv; charset=utf-8')
        .send(csv);
    }
  );

  app.get<{ Querystring: { safetyFlag?: string; eligible?: string } }>(
    '/admin/screening/submissions',
    {
      preHandler: [authenticate(), authorize(Role.ADMIN)],
    },
    async (request, reply) => {
      const safetyFlag = request.query.safetyFlag;
      const eligible = request.query.eligible;

      const where: Record<string, unknown> = {};
      if (safetyFlag === 'true') where.safetyFlag = true;
      if (eligible === 'true') where.eligible = true;
      if (eligible === 'false') where.eligible = false;

      const submissions = await prisma.waitlistScreenerSubmission.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          fwId: true,
          consented: true,
          consentedAt: true,
          eligible: true,
          disqualified: true,
          disqualifyReason: true,
          holdQueue: true,
          safetyFlag: true,
          safetyPanelShown: true,
          humanReviewFlag: true,
          reviewDueAt: true,
          sameDayCall: true,
          piNotified: true,
          source: true,
          createdAt: true,
          // answers excluded by default — PHI stays out of the list view
        },
      });

      const rows: ScreeningSubmissionRow[] = submissions.map((s) => ({
        id: s.id,
        fwId: s.fwId,
        consented: s.consented,
        consentedAt: s.consentedAt?.toISOString() ?? null,
        eligible: s.eligible,
        disqualified: s.disqualified,
        disqualifyReason: s.disqualifyReason ?? null,
        holdQueue: s.holdQueue,
        safetyFlag: s.safetyFlag,
        safetyPanelShown: s.safetyPanelShown,
        humanReviewFlag: s.humanReviewFlag,
        reviewDueAt: s.reviewDueAt?.toISOString() ?? null,
        sameDayCall: s.sameDayCall,
        piNotified: s.piNotified,
        source: s.source ?? null,
        createdAt: s.createdAt.toISOString(),
      }));

      const user = request.user as { id: string } | undefined;
      await prisma.auditLog.create({
        data: {
          userId: user?.id ?? null,
          action: 'SCREENING_SUBMISSIONS_LIST',
          resource: 'waitlist_screener_submission',
          metadata: {
            filter: { safetyFlag, eligible },
            rowCount: rows.length,
            viewedAt: new Date().toISOString(),
          },
        },
      });

      return reply.status(200).send({
        success: true,
        data: { submissions: rows },
      });
    }
  );
}
