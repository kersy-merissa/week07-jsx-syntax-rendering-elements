export default function Exercise04() {
  const name = 'Kersy';
  const city = 'Kigali';
  const year = 2026;

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">
        Hello, {name} from {city}
      </h2>
      <p className="mt-1 text-sm text-slate-600">Next year: {year + 1}</p>
    </div>
  );
}
