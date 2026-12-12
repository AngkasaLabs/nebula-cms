import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarDays } from 'lucide-react';
import { useState, type PointerEvent } from 'react';

export type Day = { date: string; created: number; published: number; uploaded: number };
const series = ['created', 'published', 'uploaded'] as const;
const colors = ['#496aec', '#14956f', '#a06ad4'];
type Metric = (typeof series)[number];
const sum = (days: Day[], key: Metric) => days.reduce((n, d) => n + d[key], 0);
const levels = [0, 1, 2, 3, 4];

export function ContentActivity({ activity, t, locale }: { activity: Day[]; t: (k: string) => string; locale: string }) {
    const [period, setPeriod] = useState(30);
    const [cursor, setCursor] = useState<number | null>(null);
    const [daily, setDaily] = useState(false);
    const [focus, setFocus] = useState<Metric | null>(null);
    const days = activity.slice(-period);
    const previous = activity.slice(-period * 2, -period);
    const formatter = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', timeZone: 'UTC' });
    const label = (i: number) => formatter.format(new Date(days[i].date + 'T00:00:00Z'));
    const visible = series.filter((k) => !focus || focus === k);
    const lines = visible.map((k) => {
        let total = 0;
        const values = days.map((day) => {
            total += day[k];
            return daily ? day[k] : total;
        });
        return { k, values, color: colors[series.indexOf(k)] };
    });
    const peak = Math.max(...lines.flatMap((l) => l.values));
    const ceiling = Math.max(4, Math.ceil(peak / 4) * 4);
    const x = (i: number) => (100 * (i + 0.5)) / period;
    const y = (value: number) => 100 - (value / ceiling) * 100;
    const active = cursor ?? period - 1;
    const inspectDate = (event: PointerEvent<HTMLDivElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        const index = Math.floor(((event.clientX - box.left) / box.width) * period);
        setCursor(Math.min(period - 1, Math.max(0, index)));
    };
    return (
        <section className="rounded-xl border px-4 pt-4 pb-6 sm:px-6 sm:pt-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[17px] font-semibold tracking-tight">{t('activity')}</h2>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-muted flex rounded-lg p-0.5">
                        {[false, true].map((mode) => (
                            <button
                                key={String(mode)}
                                aria-pressed={daily === mode}
                                onClick={() => setDaily(mode)}
                                className="text-muted-foreground aria-pressed:text-foreground aria-pressed:bg-background rounded-md px-3 py-1.5 text-[13px] font-medium aria-pressed:shadow-sm"
                            >
                                {t(mode ? 'daily' : 'cumulative')}
                            </button>
                        ))}
                    </div>
                    <Select
                        value={String(period)}
                        onValueChange={(value) => {
                            setCursor(null);
                            setPeriod(Number(value));
                        }}
                    >
                        <SelectTrigger aria-label={t('days')} className="h-8 w-auto gap-2 text-[13px]">
                            <CalendarDays />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {[7, 30, 90].map((n) => (
                                <SelectItem key={n} value={String(n)}>
                                    {n} {t('days').toLowerCase()}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
                <div className="grid grid-cols-3 gap-1 lg:grid-cols-1 lg:divide-y lg:border-r lg:pr-5">
                    {series.map((k, j) => {
                        const count = sum(days, k),
                            prior = sum(previous, k);
                        return (
                            <button
                                key={k}
                                onClick={() => setFocus(focus === k ? null : k)}
                                aria-pressed={focus === k}
                                className="group flex flex-col items-start justify-center gap-1 py-2 text-left lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:py-3"
                            >
                                <span>
                                    <span className="group-hover:text-primary flex items-center gap-2 text-[13px] font-medium sm:text-sm">
                                        <span
                                            className="size-2.5 shrink-0 rounded-[3px]"
                                            style={{ background: focus && focus !== k ? 'var(--input)' : colors[j] }}
                                        />
                                        <span className="hidden sm:inline">{t(k + '_label')}</span>
                                        <span className="sm:hidden">{t(k)}</span>
                                    </span>
                                    <span className="text-muted-foreground mt-0.5 ml-[18px] hidden text-xs sm:block">
                                        {t('previous')} {prior}
                                    </span>
                                </span>
                                <strong className="text-2xl font-semibold tracking-tight">{count}</strong>
                            </button>
                        );
                    })}
                </div>
                <div
                    className="focus-visible:outline-primary relative mt-3 mr-4 mb-6 ml-8 h-44 min-w-0 cursor-crosshair touch-pan-y lg:h-48"
                    role="slider"
                    tabIndex={0}
                    aria-label={t('activity') + ' · ' + t(daily ? 'daily' : 'cumulative')}
                    aria-valuemin={1}
                    aria-valuemax={period}
                    aria-valuenow={active + 1}
                    aria-valuetext={label(active) + ' ' + lines.map((l) => t(l.k) + ' ' + l.values[active]).join(', ')}
                    onFocus={() => setCursor((i) => i ?? period - 1)}
                    onBlur={() => setCursor(null)}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') setCursor(null);
                        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
                            event.preventDefault();
                            setCursor(
                                event.key === 'Home'
                                    ? 0
                                    : event.key === 'End'
                                      ? period - 1
                                      : Math.min(period - 1, Math.max(0, active + (event.key === 'ArrowRight' ? 1 : -1))),
                            );
                        }
                    }}
                    onPointerDown={inspectDate}
                    onPointerMove={inspectDate}
                    onPointerLeave={(event) => {
                        if (event.pointerType === 'mouse') setCursor(null);
                    }}
                >
                    {levels.map((i) => (
                        <div key={i} className={'absolute w-full border-t ' + (i ? 'border-dashed' : '')} style={{ bottom: i * 25 + '%' }}>
                            <span className="text-muted-foreground absolute right-full mr-3 -translate-y-1/2 text-xs">{(ceiling * i) / 4}</span>
                        </div>
                    ))}
                    {peak === 0 ? (
                        <span className="absolute inset-0 grid place-items-center">
                            <span className="bg-background text-muted-foreground px-2 text-sm">{t('no_activity')}</span>
                        </span>
                    ) : (
                        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute size-full overflow-visible">
                            {lines.map(({ k, values, color }, j) => {
                                if (!values.some(Boolean)) return null;
                                if (daily) {
                                    const width = 72 / period / lines.length;
                                    return (
                                        <g key={k} fill={color}>
                                            {values.map(
                                                (n, i) =>
                                                    n > 0 && (
                                                        <rect
                                                            key={i}
                                                            x={x(i) - 36 / period + j * width}
                                                            y={y(n)}
                                                            width={width * 0.95}
                                                            height={100 - y(n)}
                                                        />
                                                    ),
                                            )}
                                        </g>
                                    );
                                }
                                const path = 'M0 100 ' + values.map((n, i) => 'H' + x(i) + 'V' + y(n)).join(' ') + 'H100';
                                return (
                                    <g key={k}>
                                        <path d={path + 'V100Z'} fill={color} opacity=".065" />
                                        <path
                                            d={path}
                                            stroke={color}
                                            fill="none"
                                            strokeWidth="2.2"
                                            strokeLinejoin="round"
                                            strokeDasharray={k === 'uploaded' && lines.length > 1 ? '5 4' : undefined}
                                            vectorEffect="non-scaling-stroke"
                                        />
                                    </g>
                                );
                            })}
                        </svg>
                    )}
                    {levels.map((n) => {
                        const i = Math.round((n * (period - 1)) / 4);
                        return (
                            <span
                                key={n}
                                className={
                                    'text-muted-foreground absolute top-full mt-2.5 text-xs whitespace-nowrap ' +
                                    (n % 2 ? 'hidden sm:block' : '') +
                                    (n === 0 ? '' : n === 4 ? '-translate-x-full' : '-translate-x-1/2')
                                }
                                style={{ left: n === 0 ? '0%' : n === 4 ? '100%' : x(i) + '%' }}
                            >
                                {label(i)}
                            </span>
                        );
                    })}
                    {cursor !== null && (
                        <div className="border-foreground/30 pointer-events-none absolute top-0 h-full border-l" style={{ left: x(active) + '%' }}>
                            <div
                                className={
                                    'bg-popover absolute top-2 z-10 w-32 space-y-2 rounded-lg border p-3 text-xs shadow-md ' +
                                    (x(active) > 50 ? 'right-1' : 'left-1')
                                }
                            >
                                <strong>{label(active)}</strong>
                                {lines.map((l) => (
                                    <div className="flex items-center gap-1.5" key={l.k}>
                                        <span className="size-2 rounded-sm" style={{ background: l.color }} />
                                        {t(l.k)}
                                        <b className="ml-auto">{l.values[active]}</b>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
