export default function GoalRing({ value, goal, size = 120 }: { value: number; goal: number; size?: number }) {
  const r = (size - 16) / 2, c = 2 * Math.PI * r, pct = Math.min(1, value / Math.max(1, goal));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} dari ${goal} XP hari ini`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={13} className="stroke-line" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={13} strokeLinecap="round" className={pct >= 1 ? "stroke-ok" : "stroke-brand"}
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset .8s ease" }} />
      <text x="50%" y="48%" textAnchor="middle" className="fill-ink font-display font-extrabold tabular-nums" style={{ fontSize: size / 4.2 }}>{value}</text>
      <text x="50%" y="67%" textAnchor="middle" className="fill-muted font-semibold" style={{ fontSize: size / 9.8 }}>dari {goal} XP</text>
    </svg>
  );
}
