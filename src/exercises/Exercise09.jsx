export default function Exercise09() {
  const isActive = true;

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <span
        className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
          isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
        }`}
      >
        {isActive ? 'Active Member' : 'Inactive Member'}
      </span>
    </div>
  );
}
