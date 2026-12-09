export default function PageMessage({ children }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center text-muted">
      <div>{children}</div>
    </div>
  );
}
