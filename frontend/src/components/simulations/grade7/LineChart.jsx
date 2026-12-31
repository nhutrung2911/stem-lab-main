"use client";

/** Đồ thị đường bằng SVG. series: [{ name, color, points: [[x, y]] }] */
export default function LineChart({ series, xMin, xMax, yMin, yMax, xLabel, yLabel }) {
  const X = (x) => 55 + ((x - xMin) / (xMax - xMin)) * 500;
  const Y = (y) => 200 - ((y - yMin) / (yMax - yMin)) * 165;
  const ticks = [0, 1, 2, 3, 4];

  return (
    <svg viewBox="0 0 580 245" className="w-full rounded-2xl border border-border/80 bg-surface" role="img" aria-label={`Đồ thị ${yLabel} theo ${xLabel}`}>
      <g fontSize="12" fill="#64748b">
        {ticks.map((k) => {
          const x = xMin + ((xMax - xMin) * k) / 4;
          const y = yMin + ((yMax - yMin) * k) / 4;
          return (
            <g key={k}>
              <line x1="55" x2="555" y1={Y(y)} y2={Y(y)} stroke="#e2e8f0" />
              <text x="47" y={Y(y) + 4} textAnchor="end">{Math.round(y * 10) / 10}</text>
              <text x={X(x)} y="216" textAnchor="middle">{Math.round(x * 10) / 10}</text>
            </g>
          );
        })}
        <text x="10" y="18">{yLabel}</text>
        <text x="570" y="238" textAnchor="end">{xLabel}</text>
      </g>
      {series.map((s, i) => (
        <g key={s.name}>
          <polyline points={s.points.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")} fill="none" stroke={s.color} strokeWidth="3" />
          <text x={200 + i * 180} y="18" fontSize="12" fill={s.color}>● {s.name}</text>
        </g>
      ))}
    </svg>
  );
}
