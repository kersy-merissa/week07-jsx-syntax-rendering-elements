export default function Exercise05() {
  const profileImage = '/images/profile.jpg';
  const userName = 'Aline';

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-bold text-slate-900">Attribute Expressions</h2>
      <img
        src={profileImage}
        alt={`Portrait of ${userName}`}
        width={128}
        height={128}
        className="rounded-xl object-cover"
      />
    </div>
  );
}
