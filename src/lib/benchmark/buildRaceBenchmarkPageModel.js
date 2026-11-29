import { attachCadillacRaceBenchmark } from '@/lib/cadillacRaceBenchmark';
import { loadSeasonRounds } from '@/lib/benchmark/loadSeasonRounds';

function formatGap(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds)) return 'N/A';
  const sign = seconds > 0 ? '+' : '';
  return `${sign}${seconds.toFixed(3)}s`;
}

function formatNoCadillacClassifiedLabel(benchmark) {
  const count = benchmark?.outcome?.cadillacNonClassifiedCount ?? 0;
  if (count >= 2) return 'Double DNF';
  if (count === 1) return 'DNF';
  return 'No classified finish';
}

function hasRaceData(withBenchmark) {
  return (withBenchmark.race?.entries ?? []).length > 0;
}

function formatRaceResultLabel(driver) {
  const status = String(driver?.status || '').toLowerCase();

  if (status === 'classified' && driver?.finishPosition != null) {
    return `P${driver.finishPosition}`;
  }

  if (status === 'retired') return 'DNF';
  if (status === 'dns') return 'DNS';
  if (status === 'dsq') return 'DSQ';

  return driver?.officialStatus ?? driver?.status ?? 'N/A';
}

function mapRoundToCard(round) {
  const withBenchmark = attachCadillacRaceBenchmark(round);
  const benchmark = withBenchmark.cadillac?.raceBenchmark;
  const driverNotes = withBenchmark.cadillac?.driverNotes ?? {};
  const raceEntries = withBenchmark.race?.entries ?? [];
  const raceEntriesByCode = Object.fromEntries(raceEntries.map((entry) => [entry.driverCode, entry]));
  const retirementCount = raceEntries.filter((entry) => String(entry?.status || '').toLowerCase() === 'retired').length;

  const isPositionFallback = benchmark?.benchmark?.scaleMode === 'position-gap-fallback';
  const hasNoCadillacClassified = benchmark?.outcome?.status === 'no-cadillac-classified';
  const noCadillacClassifiedLabel = hasNoCadillacClassified ? formatNoCadillacClassifiedLabel(benchmark) : null;
  const noRaceDataLabel = !hasRaceData(withBenchmark) ? 'No race data' : null;

  return {
    id: `${withBenchmark.year}-r-${String(withBenchmark.round).padStart(2, '0')}`,
    round: withBenchmark.round,
    grandPrixName: withBenchmark.grandPrixName,
    date: withBenchmark.date,
    narrative: null,
    heroMetric: {
      label: 'Race Score',
      value: benchmark?.bestCadillac?.raceScore ?? null,
      displayValue: noCadillacClassifiedLabel ?? noRaceDataLabel ?? null,
    },
    supportingStats: [
      {
        label: 'Best Cadillac Finish',
        value: benchmark?.bestCadillac?.finishPosition != null ? `P${benchmark.bestCadillac.finishPosition}` : (noCadillacClassifiedLabel ?? noRaceDataLabel ?? 'N/A'),
      },
      {
        label: isPositionFallback ? 'Best Cadillac vs P10 (Positions)' : 'Best Cadillac vs P10',
        value: isPositionFallback
          ? (benchmark?.bestCadillac?.finishPosition != null ? `${benchmark.bestCadillac.finishPosition - 10 >= 0 ? '+' : ''}${benchmark.bestCadillac.finishPosition - 10}` : 'N/A')
          : formatGap(benchmark?.bestCadillac?.gapToP10Seconds),
      },
      {
        label: isPositionFallback ? 'P15 vs P10 Window (Positions)' : 'P15 vs P10 Window',
        value: isPositionFallback
          ? `+${benchmark?.benchmark?.p15GapToP10Positions ?? 5}`
          : formatGap(benchmark?.benchmark?.p15GapToP10Seconds),
      },
    ],
    drivers: (benchmark?.drivers ?? []).map((driver) => {
      const sourceEntry = raceEntriesByCode[driver.driverCode] ?? {};

      return {
        driverCode: driver.driverCode,
        primaryValue: formatRaceResultLabel({ ...sourceEntry, ...driver }),
        score: driver.raceScore,
        note: driverNotes?.[driver.driverCode]?.headline ?? null,
      };
    }),
    chartPoint: {
      round: withBenchmark.round,
      grandPrixName: withBenchmark.grandPrixName,
      date: withBenchmark.date,
      teamScore: benchmark?.bestCadillac?.raceScore ?? null,
      outcomeStatus: benchmark?.outcome?.status ?? null,
      outcomeLabel: noCadillacClassifiedLabel ?? noRaceDataLabel ?? null,
      retirementCount,
      drivers: (benchmark?.drivers ?? []).map((driver) => {
        const sourceEntry = raceEntriesByCode[driver.driverCode] ?? {};

        return {
          driverCode: driver.driverCode,
          score: driver.raceScore,
          resultLabel: formatRaceResultLabel({ ...sourceEntry, ...driver }),
          status: sourceEntry.status ?? driver.status ?? null,
        };
      }),
    },
  };
}

export async function buildRaceBenchmarkPageModel() {
  const rounds = await loadSeasonRounds();
  const cards = rounds.filter(hasRaceData).map(mapRoundToCard);

  return {
    mode: 'race',
    tag: null,
    title: 'Race Benchmark',
    description: 'Formula: Score = (P15 Gap to P10 - Best Cadillac Gap to P10) / (P15 Gap to P10)',
    chart: {
      title: 'Race Score Trend',
      description:
        'Race score measures how close Cadillac’s best classified finisher came to the points window, using the P10-to-P15 gap as the normalized reference band.',
      teamLegend: 'Best classified Cadillac score',
      retirementLegend: 'Number cars retired & DNF',
      latestLabel: 'Latest',
      highestLabel: 'Season High',
      averageLabel: 'Season Avg',
      rounds: cards.map((card) => card.chartPoint),
    },
    cards: [...cards].reverse(),
    cardConfig: {
      narrativeTitle: null,
      driverPrimaryLabel: null,
    },
  };
}
