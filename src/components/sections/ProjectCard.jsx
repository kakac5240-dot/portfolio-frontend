import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Card from '../ui/Card';

// Carte d'un projet : un clic ouvre la page du projet
export default function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const open = () => navigate(`/projets/${project.id}`);
  const stop = (e) => e.stopPropagation(); // un clic sur un lien externe n'ouvre pas la page

  return (
    <Card
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => e.key === 'Enter' && open()}
      className="cursor-pointer overflow-hidden transition hover:border-primary/60"
    >
      <div className="relative h-40 bg-gradient-to-br from-primary/40 to-indigo-900/50">
        {project.image_url && (
          <img src={project.image_url} alt={project.title} className="h-full w-full object-cover object-top" />
        )}
        <span className="absolute left-3 top-3 text-xs font-medium text-white">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-white">{project.title}</h3>
        {project.description && <p className="mt-2 text-sm text-muted">{project.description}</p>}
        <div className="mt-4 flex items-center justify-between text-xs text-primary-light">
          <span className="text-muted">Voir le projet →</span>
          <div className="flex gap-4">
            {project.demo_url && (
              <a href={project.demo_url} target="_blank" rel="noreferrer" onClick={stop} className="flex items-center gap-1 hover:underline">
                En ligne <FaArrowRight className="-rotate-45" />
              </a>
            )}
            {project.code_url && (
              <a href={project.code_url} target="_blank" rel="noreferrer" onClick={stop} className="flex items-center gap-1 hover:underline">
                Code <FaArrowRight className="-rotate-45" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
