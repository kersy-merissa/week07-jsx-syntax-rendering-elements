const course = 'Advanced Frontend';
const seats = 8;
const imagePath = '/images/bootcamp.jpg';

function register() {
  alert('Registration clicked');
}

export default function CourseRegistration() {
  return (
    <section
      className="registration space-y-3 rounded-2xl border bg-white p-6 shadow-sm"
      tabIndex={0}
    >
      <h2 className="text-xl font-bold text-slate-900">Registration</h2>

      <label htmlFor="email" className="block text-sm font-medium text-slate-700">
        Email
      </label>

      <input
        id="email"
        type="email"
        required
        className="w-full rounded-lg border px-3 py-2 text-sm"
      />

      <img
        src={imagePath}
        alt="Students learning"
        className="h-44 w-full rounded-xl object-cover"
      />

      <p className="text-sm text-slate-800">Course: {course}</p>
      <p className="text-sm text-slate-800">Seats left: {seats}</p>

      <button
        type="button"
        onClick={register}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Join
      </button>

      <br />
    </section>
  );
}
