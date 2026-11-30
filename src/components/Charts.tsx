import React, { useState } from 'react';
import { DesignAlternative, SentimentBreakdown, TrendPoint } from '../types/crisis';

interface DonutProps {
  sentiment: SentimentBreakdown;
  theme: DesignAlternative;
  size?: number;
  thickness?: number;
  showLegend?: boolean;
}

export const SentimentDonutChart: React.FC<DonutProps> = ({
  sentiment,
  theme,
  size = 168,
  thickness = 22,
  showLegend = true,
}) => {
  const [hovered, setHovered] = useState<'positif' | 'netral' | 'negatif' | null>(null);
  const total = sentiment.positif + sentiment.netral + sentiment.negatif || 100;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const segments: Array<{
    key: 'positif' | 'netral' | 'negatif';
    label: string;
    value: number;
    color: string;
    dotClass: string;
  }> = [
    {
      key: 'positif',
      label: 'Positif',
      value: sentiment.positif,
      color: theme === 'dark' ? '#22C55E' : '#22B573',
      dotClass: 'bg-emerald-500',
    },
    {
      key: 'netral',
      label: 'Netral',
      value: sentiment.netral,
      color: '#3B82F6',
      dotClass: 'bg-blue-500',
    },
    {
      key: 'negatif',
      label: 'Negatif',
      value: sentiment.negatif,
      color: theme === 'dark' ? '#EF4444' : '#F04E4E',
      dotClass: 'bg-red-500',
    },
  ];

  let cumulativeOffset = 0;

  const activeSeg = segments.find((s) => s.key === hovered);
  const textMain = theme === 'dark' ? 'text-slate-50' : 'text-slate-900';
  const textSub = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`Distribusi sentimen: Positif ${sentiment.positif}%, Netral ${sentiment.netral}%, Negatif ${sentiment.negatif}%`}
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={theme === 'dark' ? '#1E293B' : '#E2E8F0'}
            strokeWidth={thickness}
          />
          {segments.map((seg) => {
            const pct = seg.value / total;
            const dashLength = pct * circumference;
            const dashOffset = -cumulativeOffset * circumference;
            cumulativeOffset += pct;
            const isHovered = hovered === seg.key;

            return (
              <circle
                key={seg.key}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHovered ? thickness + 4 : thickness}
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                className="transition-all duration-200 cursor-pointer"
                style={{ opacity: hovered && !isHovered ? 0.5 : 1 }}
                onMouseEnter={() => setHovered(seg.key)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className={`text-2xl font-bold font-mono tabular-nums ${textMain}`}>
            {activeSeg ? `${activeSeg.value}%` : '100%'}
          </span>
          <span className={`text-xs font-medium ${textSub}`}>
            {activeSeg ? activeSeg.label : 'Total'}
          </span>
        </div>
      </div>

      {showLegend && (
        <div className="flex-1 w-full space-y-2.5">
          {segments.map((seg) => (
            <button
              key={seg.key}
              type="button"
              onMouseEnter={() => setHovered(seg.key)}
              onMouseLeave={() => setHovered(null)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                hovered === seg.key
                  ? theme === 'dark'
                    ? 'bg-slate-800'
                    : 'bg-slate-100'
                  : 'bg-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full shrink-0 ${seg.dotClass}`} />
                <span className={`text-sm font-medium ${textMain}`}>{seg.label}</span>
              </span>
              <span className={`text-sm font-semibold font-mono tabular-nums ${textMain}`}>
                {seg.value}%
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface TrendChartProps {
  data: TrendPoint[];
  theme: DesignAlternative;
  mode?: 'negative-focus' | 'all-series';
  height?: number;
}

export const SentimentTrendChart: React.FC<TrendChartProps> = ({
  data,
  theme,
  mode = 'negative-focus',
  height = 228,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const width = 580;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 42;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const getX = (idx: number) =>
    padLeft + (data.length > 1 ? (idx / (data.length - 1)) * innerW : innerW / 2);
  const getY = (val: number) => padTop + ((100 - val) / 100) * innerH;

  const lineColor =
    theme === 'modern' ? '#5B4CE6' : theme === 'dark' ? '#3B82F6' : '#2563EB';
  const areaStart =
    theme === 'modern'
      ? 'rgba(124, 58, 237, 0.28)'
      : theme === 'dark'
      ? 'rgba(59, 130, 246, 0.24)'
      : 'rgba(37, 99, 235, 0.14)';
  const gridColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';
  const labelColor = theme === 'dark' ? '#94A3B8' : '#64748B';
  const valueTextColor = theme === 'dark' ? '#E2E8F0' : '#1E293B';

  const negPoints = data.map((d, i) => ({ x: getX(i), y: getY(d.negatif) }));
  const negPath = negPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${negPath} L ${negPoints[negPoints.length - 1].x.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${negPoints[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const posPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.positif).toFixed(1)}`)
    .join(' ');
  const neuPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.netral).toFixed(1)}`)
    .join(' ');

  const thresholdY = getY(60);
  const hoveredPoint = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="relative w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px]">
        <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}>
          Sumbu Y: Persentase Sentimen (%)
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 inline-block rounded"
              style={{ backgroundColor: lineColor }}
            />
            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
              Sentimen Negatif
            </span>
          </span>
          {mode === 'all-series' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 inline-block bg-emerald-500 rounded" />
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Positif
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 inline-block bg-sky-400 rounded" />
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Netral
                </span>
              </span>
            </>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t border-dashed border-red-500 inline-block" />
            <span className="text-red-500 font-medium">Batas Krisis 60%</span>
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Grafik tren sentimen 5 hari terakhir dengan sumbu persentase dan tanggal"
      >
        <defs>
          <linearGradient id={`trendGrad-${theme}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={areaStart} />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={gridColor}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10.5"
                fill={labelColor}
                className="font-mono"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* 60% Crisis Threshold Line */}
        <line
          x1={padLeft}
          y1={thresholdY}
          x2={width - padRight}
          y2={thresholdY}
          stroke="#EF4444"
          strokeWidth="1.25"
          strokeDasharray="5 4"
          opacity={0.75}
        />

        {data.map((d, i) => {
          const x = getX(i);
          return (
            <g key={d.date}>
              <line
                x1={x}
                y1={padTop}
                x2={x}
                y2={padTop + innerH}
                stroke={gridColor}
                strokeDasharray="3 3"
                strokeWidth="1"
                opacity={0.7}
              />
              <text
                x={x}
                y={padTop + innerH + 16}
                textAnchor="middle"
                fontSize="11"
                fill={labelColor}
                className="font-sans font-medium"
              >
                {d.date}
              </text>
            </g>
          );
        })}

        <text
          x={padLeft + innerW / 2}
          y={height - 4}
          textAnchor="middle"
          fontSize="10.5"
          fill={labelColor}
          className="font-sans"
        >
          Sumbu X: Tanggal Pemantauan (Data Simulasi)
        </text>

        <path d={areaPath} fill={`url(#trendGrad-${theme})`} />

        {mode === 'all-series' && (
          <>
            <path
              d={posPath}
              fill="none"
              stroke="#22C55E"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <path
              d={neuPath}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeDasharray="2 3"
            />
          </>
        )}

        <path
          d={negPath}
          fill="none"
          stroke={lineColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {data.map((d, i) => {
          const cx = getX(i);
          const cy = getY(d.negatif);
          const isActive = activeIndex === i;
          return (
            <g key={d.date}>
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 6.5 : 4.5}
                fill={d.negatif >= 60 ? '#EF4444' : lineColor}
                stroke={theme === 'dark' ? '#0F172A' : '#FFFFFF'}
                strokeWidth="2"
              />
              <text
                x={cx}
                y={cy - 10}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill={d.negatif >= 60 ? '#EF4444' : valueTextColor}
                className="font-mono"
              >
                {d.negatif}%
              </text>
              <rect
                x={cx - 32}
                y={padTop}
                width="64"
                height={innerH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              />
            </g>
          );
        })}
      </svg>

      {hoveredPoint && activeIndex !== null && (
        <div
          className={`mt-2 flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-lg border text-xs ${
            theme === 'dark'
              ? 'bg-slate-900 border-slate-700 text-slate-200'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <span className="font-semibold">{hoveredPoint.date}</span>
          <div className="flex items-center gap-4 font-mono tabular-nums">
            <span className="text-red-500 font-medium">Negatif {hoveredPoint.negatif}%</span>
            <span className="text-emerald-600 font-medium">Positif {hoveredPoint.positif}%</span>
            <span className="text-blue-500 font-medium">Netral {hoveredPoint.netral}%</span>
            <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}>
              {hoveredPoint.mentions.toLocaleString('id-ID')} sebutan
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
