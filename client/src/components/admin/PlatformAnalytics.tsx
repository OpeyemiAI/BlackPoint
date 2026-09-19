import { Chart } from 'primereact/chart';

export interface PlatformTrader {
  trader: {
    _id: string;
    firstName: string;
    lastName: string;
    profilePicture?: string;
    rating?: number;
  } | null;
  tradeCount: number;
}

export interface PlatformTrade {
  _id: string;
  title: string;
  currencysell: string;
  currencybuy: string;
  status: string;
  posted_at: string;
  postedBy?: {
    firstName?: string;
    lastName?: string;
  } | null;
}

export interface PlatformMetrics {
  newTraders: number;
  totalActiveTraders: number;
  totalCompletedTrades: number;
  liveTradeCounter: number;
  averageTradesPerTrader: number;
  topTraders: PlatformTrader[];
  topTradersThisWeek: PlatformTrader[];
  topActivePairs: { pair: string; tradeCount: number }[];
  monthlyTradeVolume: { labels: string[]; values: number[] };
  userGrowth: { labels: string[]; values: number[] };
  platformImprovements: {
    label: string;
    value: number;
    absolute?: boolean;
  }[];
  recentTrades: PlatformTrade[];
}

const numberFormatter = new Intl.NumberFormat('en-US');

const shortMonth = (value: string) => {
  const [year, month] = value.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', {
    month: 'short',
  });
};

const initials = (firstName = '', lastName = '') =>
  `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || '?';

const displayName = (trader: PlatformTrader['trader']) =>
  trader ? `${trader.firstName} ${trader.lastName}`.trim() : 'Unknown trader';

const MetricTile = ({
  label,
  value,
  hint,
  accent = 'bg-primary',
}: {
  label: string;
  value: string | number;
  hint: string;
  accent?: string;
}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-4 flex items-center justify-between gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </span>
      <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />
    </div>
    <p className="text-2xl font-semibold tracking-tight text-slate-900">
      {typeof value === 'number' ? numberFormatter.format(value) : value}
    </p>
    <p className="mt-1 text-xs text-slate-500">{hint}</p>
  </div>
);

const RankingList = ({
  title,
  entries,
}: {
  title: string;
  entries: PlatformTrader[];
}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
        {entries.length} ranked
      </span>
    </div>
    <div className="space-y-3">
      {entries.length ? (
        entries.map((entry, index) => (
          <div className="flex items-center gap-3" key={`${entry.trader?._id}-${index}`}>
            <span className="w-4 text-xs font-semibold text-slate-400">{index + 1}</span>
            {entry.trader?.profilePicture ? (
              <img
                src={entry.trader.profilePicture}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {initials(entry.trader?.firstName, entry.trader?.lastName)}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">
                {displayName(entry.trader)}
              </p>
              <p className="text-xs text-slate-500">
                {entry.trader?.rating ? `${entry.trader.rating.toFixed(1)} rating` : 'Active trader'}
              </p>
            </div>
            <span className="text-sm font-semibold text-primary">
              {entry.tradeCount} trades
            </span>
          </div>
        ))
      ) : (
        <p className="py-5 text-center text-sm text-slate-500">No trade activity yet.</p>
      )}
    </div>
  </div>
);

const PlatformAnalytics = ({ metrics }: { metrics: PlatformMetrics | null }) => {
  if (!metrics) return null;

  const volumeChart = {
    labels: metrics.monthlyTradeVolume.labels.map(shortMonth),
    datasets: [
      {
        label: 'Trades',
        data: metrics.monthlyTradeVolume.values,
        borderColor: '#7650e8',
        backgroundColor: 'rgba(118, 80, 232, 0.12)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const growthChart = {
    labels: metrics.userGrowth.labels.map(shortMonth),
    datasets: [
      {
        label: 'New traders',
        data: metrics.userGrowth.values,
        borderColor: '#0f9f6e',
        backgroundColor: 'rgba(15, 159, 110, 0.1)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
    },
  };

  return (
    <section className="mt-6 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Platform pulse
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900">Trading activity at a glance</h2>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
          Live data
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricTile
          label="Live trade counter"
          value={metrics.liveTradeCounter}
          hint="Published trades right now"
          accent="bg-emerald-500"
        />
        <MetricTile
          label="Active traders"
          value={metrics.totalActiveTraders}
          hint="Accounts ready to trade"
          accent="bg-blue-500"
        />
        <MetricTile
          label="Completed trades"
          value={metrics.totalCompletedTrades}
          hint="Marked completed"
          accent="bg-violet-500"
        />
        <MetricTile
          label="New traders"
          value={metrics.newTraders}
          hint="Joined in the last 30 days"
          accent="bg-amber-500"
        />
        <MetricTile
          label="Avg. trades / trader"
          value={metrics.averageTradesPerTrader}
          hint="Across active trade activity"
          accent="bg-pink-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3">
            <h3 className="font-semibold text-slate-900">Monthly trade volume</h3>
            <p className="text-xs text-slate-500">Published and completed trades over six months</p>
          </div>
          <div className="h-56">
            <Chart type="line" data={volumeChart} options={chartOptions} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3">
            <h3 className="font-semibold text-slate-900">User growth</h3>
            <p className="text-xs text-slate-500">New trader registrations over six months</p>
          </div>
          <div className="h-56">
            <Chart type="line" data={growthChart} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <RankingList title="Traders with most trades" entries={metrics.topTraders} />
        <RankingList title="Top traders this week" entries={metrics.topTradersThisWeek} />
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="font-semibold text-slate-900">Top active pairs</h3>
          <p className="mb-4 mt-1 text-xs text-slate-500">Most-used exchange combinations</p>
          <div className="space-y-3">
            {metrics.topActivePairs.length ? (
              metrics.topActivePairs.map((pair, index) => (
                <div className="flex items-center gap-3" key={pair.pair}>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                    {index + 1}
                  </span>
                  <span className="flex-1 text-sm font-medium text-slate-800">{pair.pair}</span>
                  <span className="text-sm font-semibold text-primary">{pair.tradeCount}</span>
                </div>
              ))
            ) : (
              <p className="py-5 text-center text-sm text-slate-500">No pairs available yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.6fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="font-semibold text-slate-900">Platform improvements</h3>
          <p className="mb-4 mt-1 text-xs text-slate-500">Compared with the previous period</p>
          <div className="space-y-3">
            {metrics.platformImprovements.map((item) => (
              <div className="flex items-center justify-between gap-3" key={item.label}>
                <span className="text-sm text-slate-600">{item.label}</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    item.absolute || item.value >= 0
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {item.absolute ? numberFormatter.format(item.value) : `${item.value >= 0 ? '+' : ''}${item.value}%`}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <h3 className="font-semibold text-slate-900">Recent trades</h3>
              <p className="text-xs text-slate-500">Latest activity from the marketplace</p>
            </div>
            <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              Live ticker
            </span>
          </div>
          <div className="flex gap-3 overflow-x-auto p-4">
            {metrics.recentTrades.length ? (
              metrics.recentTrades.map((trade) => (
                <div
                  className="min-w-[190px] rounded-lg bg-slate-50 p-3 ring-1 ring-slate-100"
                  key={trade._id}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-primary">
                      {trade.currencysell} / {trade.currencybuy}
                    </span>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  </div>
                  <p className="truncate text-sm font-medium text-slate-800">{trade.title}</p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {trade.postedBy
                      ? `${trade.postedBy.firstName || ''} ${trade.postedBy.lastName || ''}`.trim()
                      : 'Marketplace trader'}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400">
                    <span>{trade.status}</span>
                    <span>{new Date(trade.posted_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-5 text-sm text-slate-500">No recent trades to display.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformAnalytics;