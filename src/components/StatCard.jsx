export default function StatCard({ icon: Icon, label, value, tone = "text-neon" }) {
  return (
    <div className="surface rounded-md p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value ?? 0}</p>
        </div>
        {Icon ? (
          <div className={`flex h-11 w-11 items-center justify-center rounded-md border border-line bg-ink/70 ${tone}`}>
            <Icon size={21} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
