// GET /api/dv/metrics/scope-cards?scope=CAMPAIGN|IO&id=<public id>[&d=<range>]: data of the built-in chart cards on the
// campaign page (all its insertion orders) and the insertion order page (all its line items), CAM-063.
// The page only knows the public id of its entity, so the child ids are resolved here. Session, sandbox and RLS
// work like the other metrics routes (routes.md 8.0).
import { NextResponse } from 'next/server';
import { resolveSession } from '@/lib/auth/session';
import { withSandbox } from '@/lib/db';
import {
  DateRangeParamError,
  FxRateMissingError,
  getChartCardDataTx,
  resolveRangeForEntity,
} from '@/lib/metrics';
import { can } from '@/lib/rbac/can';
import { parseIdRef, whereId } from '@/lib/routes/params';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };
const MAX_IDS = 1000;

function fail(error: string, status: number, message?: string) {
  return NextResponse.json(
    { error, ...(message ? { message } : {}) },
    { status, headers: NO_STORE },
  );
}

export async function GET(request: Request) {
  const session = await resolveSession();
  if (!session.ok) return fail('UNAUTHENTICATED', 401);
  const user = session.user;
  const sandboxId = user.sandboxId;
  if (!sandboxId || !can(user, 'view', { sandboxId })) return fail('FORBIDDEN', 403);

  const params = new URL(request.url).searchParams;
  const scope = params.get('scope');
  const ref = parseIdRef(params.get('id') ?? undefined);
  if ((scope !== 'CAMPAIGN' && scope !== 'IO') || !ref) {
    return fail('BAD_REQUEST', 400, 'scope must be CAMPAIGN or IO and id a public id');
  }
  const d = params.get('d');

  try {
    const data = await withSandbox(sandboxId, async (tx) => {
      const select = { id: true, advertiser: { select: { currencyCode: true } } } as const;
      const level = scope === 'CAMPAIGN' ? ('io' as const) : ('li' as const);
      let currency: string;
      let ids: string[];
      if (scope === 'CAMPAIGN') {
        const parent = await tx.campaign.findFirst({ where: whereId(ref), select });
        if (!parent) return null;
        currency = parent.advertiser.currencyCode;
        ids = (
          await tx.insertionOrder.findMany({
            where: { campaignId: parent.id },
            select: { id: true },
            take: MAX_IDS,
          })
        ).map((r) => r.id);
      } else {
        const parent = await tx.insertionOrder.findFirst({ where: whereId(ref), select });
        if (!parent) return null;
        currency = parent.advertiser.currencyCode;
        ids = (
          await tx.lineItem.findMany({
            where: { ioId: parent.id },
            select: { id: true },
            take: MAX_IDS,
          })
        ).map((r) => r.id);
      }
      const ctx = await resolveRangeForEntity(tx, sandboxId, level, ids[0], d);
      const cards = await getChartCardDataTx(tx, {
        level,
        ids,
        range: ctx.range,
        sandboxId,
        today: ctx.today,
        currency,
      });
      return { range: ctx.range, today: ctx.today, currency, cards };
    });
    if (!data) return fail('NOT_FOUND', 404);
    return NextResponse.json(data, { headers: NO_STORE });
  } catch (e) {
    if (e instanceof DateRangeParamError) return fail('BAD_RANGE', 400, e.message);
    if (e instanceof FxRateMissingError) return fail('FX_RATE_MISSING', 422, e.message);
    throw e;
  }
}
