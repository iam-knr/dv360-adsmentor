'use client';

// Chart cards of the campaign and IO pages (module 06 2.4, AC-06-17, fidelity audit CAM-063): five FIXED built-in
// cards in a row (Total cost, Avg. performance, Impressions lost, Added impression reach, Explore budget options),
// no carousel arrows, a spinner while the cards load and no captions in the empty cards. Total cost, Avg. performance
// and Impressions lost read their data from /api/dv/metrics/scope-cards; Added impression reach and Explore budget
// options stay empty like the engine says (module 11). When the request fails every card stays empty, as before.
// Saved custom charts follow the built-in cards.
import { useEffect, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { DvChartCard, DvGoalProgress, DvSparkBars } from '@/components/dv';
import { DvIcon } from '@/components/icons';
import { useCustomCharts } from '@/components/charts/CustomCharts';
import { useViewer } from '@/components/shell/ViewerProvider';
import { KPI_LABEL, kpiGoalText } from '@/lib/campaigns/kpi';
import { format as formatMoney, isCurrencyCode } from '@/lib/money';
import type { ChartCardData } from '@/lib/metrics/types';
import type { Kpi } from '@/lib/validation';
import { MONEY_KPIS } from '@/lib/validation/constants/goals-kpis';

interface ScopeCards {
  today: string;
  currency: string;
  cards: ChartCardData[];
}

type CardOf<K extends ChartCardData['id']> = Extract<ChartCardData, { id: K }>;

const money = (v: number, currency: string) =>
  isCurrencyCode(currency) ? formatMoney(v, currency) : v.toFixed(2);
const count = (v: number) => Math.round(v).toLocaleString('en-US');

/** Bars of a day series: the label is the day of the month, today's bar is dark. */
function DaySpark({
  days,
  today,
  label,
}: {
  days: { date: string; value: number | null }[];
  today: string;
  label: string;
}) {
  const idx = days.findIndex((d) => d.date === today);
  return (
    <DvSparkBars
      data={days.map((d) => ({ label: String(Number(d.date.slice(8, 10))), value: d.value ?? 0 }))}
      {...(idx >= 0 ? { todayIndex: idx } : {})}
      label={label}
    />
  );
}

function TotalCostBody({ card, today }: { card: CardOf<'totalCost'>; today: string }) {
  return (
    <Box>
      <Typography variant="kpiValue">{money(card.total, card.currency)}</Typography>
      <Typography variant="caption" component="p" sx={{ mb: 2 }}>
        Today {money(card.today, card.currency)}
        {card.budget !== null ? ` of ${money(card.budget, card.currency)} budget` : ''}
      </Typography>
      <DaySpark days={card.days} today={today} label="Cost" />
    </Box>
  );
}

function actualText(kpi: Kpi, v: number, currency: string): string {
  if ((MONEY_KPIS as readonly string[]).includes(kpi)) return money(v, currency);
  if (kpi === 'VALUE_COST') return v.toFixed(2);
  return `${v.toFixed(2)}%`;
}

function AvgPerformanceBody({ card, today }: { card: CardOf<'avgPerformance'>; today: string }) {
  const kpi: Kpi | null = card.kpi;
  if (!kpi || kpi === 'OTHER') {
    return (
      <Typography variant="caption" component="p">
        No performance goal set
      </Typography>
    );
  }
  const lowerIsBetter = (MONEY_KPIS as readonly string[]).includes(kpi);
  const goalText = isCurrencyCode(card.currency)
    ? kpiGoalText(kpi, card.goal, card.currency)
    : null;
  if (card.actual === null) {
    return (
      <Box>
        <Typography variant="body2">{KPI_LABEL[kpi]}</Typography>
        <Typography variant="caption">Not enough data yet</Typography>
      </Box>
    );
  }
  const actual = actualText(kpi, card.actual, card.currency);
  return (
    <Box>
      {card.goal !== null && goalText ? (
        <DvGoalProgress
          value={card.actual}
          valueText={actual}
          goal={card.goal}
          goalText={goalText}
          higherIsBetter={!lowerIsBetter}
        />
      ) : (
        <>
          <Typography variant="kpiValue">{actual}</Typography>
          <Typography variant="caption" component="p">
            {KPI_LABEL[kpi]}
          </Typography>
        </>
      )}
      <Box sx={{ mt: 2 }}>
        <DaySpark days={card.days} today={today} label={KPI_LABEL[kpi]} />
      </Box>
    </Box>
  );
}

function ImpressionsLostBody({ card, today }: { card: CardOf<'impressionsLost'>; today: string }) {
  const parts = (
    [
      ['Budget', card.byReason.budget],
      ['Pacing', card.byReason.pacing],
      ['Bid', card.byReason.bid],
      ['Other', card.byReason.other],
    ] as const
  ).filter(([, v]) => v > 0);
  return (
    <Box>
      <Typography variant="kpiValue">{count(card.total)}</Typography>
      {parts.length ? (
        <Typography variant="caption" component="p" sx={{ mb: 2 }}>
          {parts.map(([name, v]) => `${name} ${count(v)}`).join(' · ')}
        </Typography>
      ) : null}
      <DaySpark days={card.days} today={today} label="Impressions lost" />
    </Box>
  );
}

function Spinner() {
  return (
    <CircularProgress
      size={24}
      aria-label="Loading"
      role="progressbar"
      sx={{ alignSelf: 'center' }}
    />
  );
}

export function CampaignChartStrip({
  scope = 'CAMPAIGN',
  scopeId,
}: {
  scope?: 'CAMPAIGN' | 'IO' | 'LI';
  scopeId: string;
}) {
  const custom = useCustomCharts(scope, scopeId);
  const { clock } = useViewer().chrome;
  // The sim date of yesterday: the card covers the last full day.
  const lostPeriod = clock
    ? `(${new Intl.DateTimeFormat('en-US', { timeZone: clock.timeZone, month: 'short', day: 'numeric' }).format(new Date(new Date(clock.simNow).getTime() - 86_400_000))})`
    : undefined;
  const d = useSearchParams()?.get('d') ?? null;
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<ScopeCards | null>(null);
  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    const qs = new URLSearchParams({ scope, id: scopeId });
    if (d) qs.set('d', d);
    fetch(`/api/dv/metrics/scope-cards?${qs.toString()}`, { signal: ac.signal, cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<ScopeCards>) : null))
      .then((json) => {
        if (ac.signal.aborted) return;
        setData(json && Array.isArray(json.cards) ? json : null);
        setLoading(false);
      })
      .catch(() => {
        if (ac.signal.aborted) return;
        setData(null);
        setLoading(false);
      });
    return () => ac.abort();
  }, [scope, scopeId, d]);
  const spinner = loading ? <Spinner /> : null;
  const find = <K extends ChartCardData['id']>(id: K): CardOf<K> | undefined =>
    data?.cards.find((c): c is CardOf<K> => c.id === id);
  const today = data?.today ?? '';
  const totalCost = find('totalCost');
  const avgPerformance = find('avgPerformance');
  const impressionsLost = find('impressionsLost');
  const bodyFor = (card: ReactNode): ReactNode => (loading ? spinner : card);
  return (
    <>
      {custom.panel}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <Button variant="outlined" size="small" onClick={custom.onCustomize}>
            Customize charts
          </Button>
          {custom.suggestions.map((s) => (
            <Chip
              key={s}
              variant="outlined"
              icon={<DvIcon name="auto_awesome" size={16} />}
              label={s}
              onClick={() => custom.onSuggestion(s)}
            />
          ))}
          <Box sx={{ flex: 1 }} />
          <Button size="small" onClick={custom.onTour} startIcon={<DvIcon name="tour" size={18} />}>
            Tour custom charts
          </Button>
          <Button
            size="small"
            onClick={custom.onShare}
            startIcon={<DvIcon name="share" size={18} />}
          >
            Share
          </Button>
        </Box>
        <Box
          role="region"
          aria-label="Charts"
          data-testid="chart-cards"
          aria-busy={loading || undefined}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}
        >
          <DvChartCard title="Total cost" locked>
            {bodyFor(totalCost ? <TotalCostBody card={totalCost} today={today} /> : null)}
          </DvChartCard>
          <DvChartCard title="Avg. performance" locked>
            {bodyFor(
              avgPerformance ? <AvgPerformanceBody card={avgPerformance} today={today} /> : null,
            )}
          </DvChartCard>
          <DvChartCard
            title="Impressions lost"
            {...(lostPeriod ? { period: lostPeriod } : {})}
            help="Impressions that were lost to budget, pacing, minimum bid or external bids."
            locked
          >
            {bodyFor(
              impressionsLost ? <ImpressionsLostBody card={impressionsLost} today={today} /> : null,
            )}
          </DvChartCard>
          <DvChartCard
            title="Added impression reach"
            help="Extra reach a looser frequency cap or more audience data would add."
            locked
          >
            {spinner}
          </DvChartCard>
          <DvChartCard title="Explore budget options" locked>
            {spinner}
          </DvChartCard>
          {custom.cards}
        </Box>
      </Box>
    </>
  );
}
