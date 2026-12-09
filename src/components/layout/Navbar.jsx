import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowRight, FaBars, FaCode, FaTimes } from 'react-icons/fa';
import { closeMenu, openContact, toggleMenu } from '../../features/ui/uiSlice';
import useActiveSection from '../../hooks/useActiveSection';
import Button from '../ui/Button';

const LINKS = [
  { label: 'Accueil', to: '/', id: 'accueil' },
  { label: 'À propos', to: '/#apropos', id: 'apropos' },
  { label: 'Compétences', to: '/#competences', id: 'competences' },
  { label: 'Projets', to: '/projets', id: 'projets' },
  { label: 'Contact', to: '/#contact', id: 'contact' },
];
const IDS = LINKS.map((l) => l.id);

export default function Navbar({ profile }) {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);
  const { pathname } = useLocation();
  const spy = useActiveSection(IDS, pathname);

  // Sur la page Projets, « Projets » est actif ; sur l'accueil, c'est la section visible
  let active = null;
  if (pathname.startsWith('/projets')) active = 'projets';
  else if (pathname === '/') active = spy;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <FaCode className="text-primary-light" />
          {profile.full_name}
        </Link>

        <nav className="hidden items-center gap-9 text-sm md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              className={`relative transition hover:text-white ${active === link.id ? 'text-white' : 'text-muted'}`}
            >
              {link.label}
              {active === link.id && (
                <span className="absolute -bottom-[1.45rem] left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
          ))}
        </nav>

        <Button
          className="hidden md:inline-flex"
          onClick={() => dispatch(openContact())}
          icon={<FaArrowRight className="-rotate-45 text-xs" />}
        >
          Me recruter
        </Button>

        <button
          className="text-xl text-white md:hidden"
          onClick={() => dispatch(toggleMenu())}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-line px-6 py-4 text-sm text-muted md:hidden">
          {LINKS.map((link) => (
            <Link key={link.id} to={link.to} onClick={() => dispatch(closeMenu())} className="hover:text-white">
              {link.label}
            </Link>
          ))}
          <button onClick={() => dispatch(openContact())} className="text-left text-primary-light">
            Me recruter
          </button>
        </nav>
      )}
    </header>
  );
}
