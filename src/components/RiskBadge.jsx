const styles = {
  Low: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  Medium: "border-warning/40 bg-warning/10 text-warning",
  High: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  Critical: "border-danger/40 bg-danger/10 text-danger"
};

export default function RiskBadge({ level }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[level] || styles.Low}`}>
      {level || "Low"}
    </span>
  );
}
