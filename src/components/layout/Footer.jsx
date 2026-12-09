export default function Footer({ profile }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.full_name}. Tous droits réservés.</p>
        <p>Fait avec <span className="text-red-500">♥</span> par {profile.first_name}</p>
      </div>
    </footer>
  );
}
