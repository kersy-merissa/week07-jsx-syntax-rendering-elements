export default function Exercise03() {
  function handleFormAction() {
    alert('Form button clicked');
  }

  return (
    <form className="space-y-3 rounded-xl border bg-white p-5 shadow-sm" tabIndex={0}>
      <h2 className="text-lg font-bold text-slate-900">Converted Form</h2>
      <div>
        <label htmlFor="ex03-email" className="block text-sm font-medium text-slate-700">
          Email Address
        </label>
        <input
          id="ex03-email"
          type="email"
          className="mt-1 w-full rounded-lg border px-3 py-1.5 text-sm"
        />
      </div>
      <button
        type="button"
        onClick={handleFormAction}
        className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white"
      >
        Submit
      </button>
    </form>
  );
}
