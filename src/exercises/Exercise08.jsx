export default function Exercise08() {
  const borderColor = '#0f766e';

  return (
    <div
      style={{
        backgroundColor: '#f8fafc',
        padding: 16,
        borderRadius: 12,
        border: `2px solid ${borderColor}`,
      }}
    >
      <p className="text-sm font-semibold text-slate-900">
        Styled notice box using a JSX style object
      </p>
    </div>
  );
}
