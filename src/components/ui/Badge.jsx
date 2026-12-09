export default function Badge({ children }) {
  return (
    <span className="inline-block rounded border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-primary-light">
      {children}
    </span>
  );
}
