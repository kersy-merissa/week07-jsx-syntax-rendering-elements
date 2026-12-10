export default function Exercise06() {
  const score = 82;
  const statusBeforeReturn = score >= 60 ? 'Pass' : 'Retry';

  return (
    <div className="space-y-2 rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Expression vs Statement</h2>
      <p className="text-sm text-slate-700">Score: {score}</p>
      <p className="text-sm text-slate-700">Computed before return: {statusBeforeReturn}</p>
      <p className="text-sm font-medium text-slate-900">
        Ternary result: {score >= 60 ? 'Pass' : 'Retry'}
      </p>
    </div>
  );
}
