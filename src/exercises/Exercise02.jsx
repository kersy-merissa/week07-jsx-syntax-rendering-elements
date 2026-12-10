export default function Exercise02() {
  return (
    <article className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Contact Card</h2>
      <img
        src="/images/profile.jpg"
        alt="Contact card avatar"
        className="my-3 h-16 w-16 rounded-full object-cover"
      />
      <label htmlFor="ex02-name" className="block text-sm font-medium text-slate-700">
        Name
      </label>
      <input
        id="ex02-name"
        type="text"
        defaultValue="Kersy"
        className="mt-1 rounded-lg border px-3 py-1.5 text-sm"
      />
      <br />
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
        <li>Email: kersy@example.com</li>
        <li>City: Kigali, Rwanda</li>
      </ul>
    </article>
  );
}
