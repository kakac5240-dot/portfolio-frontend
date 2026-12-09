export default function SectionTitle({ eyebrow, title, centered = true }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-primary-light">{eyebrow}</p>
      <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      <span className="mx-auto mt-3 block h-0.5 w-8 rounded bg-primary" />
    </div>
  );
}
