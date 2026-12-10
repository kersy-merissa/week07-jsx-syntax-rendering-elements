export default function Exercise10() {
  const technologies = [
    { id: 'react', name: 'React' },
    { id: 'tailwind', name: 'Tailwind CSS' },
    { id: 'vite', name: 'Vite' },
  ];

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      {/* This JSX comment is ignored by the renderer and never appears on screen */}
      <h2 className="text-lg font-bold text-slate-900">Technologies</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
        {technologies.map((tech) => (
          <li key={tech.id}>{tech.name}</li>
        ))}
      </ul>
    </div>
  );
}
