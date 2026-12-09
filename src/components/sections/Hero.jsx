import { Link } from 'react-router-dom';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import DynamicIcon from '../ui/DynamicIcon';

const Str = ({ children }) => <span className="text-orange-300">"{children}"</span>;

export default function Hero({ profile, technologies, skills }) {
  const shownSkills = skills.slice(0, 4);

  return (
    <section id="accueil" className="mx-auto grid max-w-6xl items-end gap-8 px-6 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Texte */}
      <div className="self-center py-14 lg:py-24">
        <Badge>{profile.job_title}</Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Bonjour, je suis <span className="text-primary-light">{profile.first_name}</span>
        </h1>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-[2rem]">{profile.headline}</h2>
        {profile.intro && <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">{profile.intro}</p>}

        <div className="mt-8 flex flex-wrap gap-4">
          <Button as={Link} to="/projets" icon={<FaArrowRight className="-rotate-45 text-xs" />}>
            Voir mes projets
          </Button>
          {profile.cv_url && (
            <Button as="a" href={profile.cv_url} target="_blank" rel="noreferrer" variant="outline" icon={<FaDownload className="text-xs" />}>
              Télécharger mon CV
            </Button>
          )}
        </div>

        {technologies.length > 0 && (
          <div className="mt-10">
            <p className="mb-4 text-[11px] uppercase tracking-widest text-muted">Technologies que j'utilise</p>
            <div className="flex flex-wrap gap-5">
              {technologies.map((tech) => (
                <span key={tech.id} title={tech.name}>
                  <DynamicIcon name={tech.icon} colored className="text-3xl" />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Photo + décor */}
      <div className="relative mx-auto h-[25rem] w-full max-w-lg sm:h-[29rem] lg:ml-auto lg:mr-0">
        {/* grille de points */}
        <div
          className="absolute right-2 top-6 h-24 w-24 opacity-60"
          style={{ backgroundImage: 'radial-gradient(#a78bfa 1.5px, transparent 1.5px)', backgroundSize: '14px 14px' }}
        />
        {/* grand cercle violet */}
        <div className="absolute left-1/2 top-4 grid h-72 w-72 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-b from-primary to-indigo-800 sm:h-80 sm:w-80">
          {!profile.photo_url && <span className="text-8xl font-bold text-white/90">{profile.first_name.charAt(0)}</span>}
        </div>
        {/* photo posée en bas, comme sur la maquette */}
        {profile.photo_url && (
          <img
            src={profile.photo_url}
            alt={profile.full_name}
            className="absolute bottom-0 left-1/2 h-full max-w-none -translate-x-1/2 object-contain object-bottom"
          />
        )}
        {/* flèche courbe */}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="absolute bottom-20 left-0 hidden h-16 w-16 text-primary-light sm:block"
        >
          <path d="M10 54 C 4 34, 20 14, 40 12" />
          <path d="M32 6 L41 12 L33 19" />
        </svg>
        {/* carte de code */}
        <div className="absolute right-0 top-28 w-56 rounded-lg border border-line bg-card/95 p-4 font-mono text-[11px] shadow-xl sm:w-60">
          <p className="mb-3 flex items-center justify-between text-muted">
            <span>&lt;/&gt; Code</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </p>
          <code className="block break-words leading-relaxed text-slate-300">
            <div><span className="text-sky-400">const</span> developpeur = {'{'}</div>
            <div className="pl-3">nom: <Str>{profile.first_name}</Str>,</div>
            <div className="pl-3">
              competences: [
              {shownSkills.map((s, i) => (
                <span key={s.id}><Str>{s.name}</Str>{i < shownSkills.length - 1 && ', '}</span>
              ))}
              ],
            </div>
            <div className="pl-3">passion: <Str>{profile.headline}</Str>,</div>
            <div>{'};'}</div>
          </code>
        </div>
      </div>
    </section>
  );
}
