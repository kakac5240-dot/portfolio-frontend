import { Link, useOutletContext, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import Button from '../components/ui/Button';

// Page d'un projet : grande image, description et liens
export default function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useOutletContext();
  const project = projects.find((p) => String(p.id) === id);

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-muted">Ce projet est introuvable.</p>
        <Link to="/projets" className="mt-4 inline-block text-primary-light underline">Retour aux projets</Link>
      </section>
    );
  }

  const hasLinks = project.demo_url || project.code_url;

  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <Link to="/projets" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-white">
        <FaArrowLeft className="text-xs" /> Tous les projets
      </Link>

      <div className="overflow-hidden rounded-xl border border-line bg-gradient-to-br from-primary/40 to-indigo-900/50">
        <div className="aspect-video">
          {project.image_url && (
            <img src={project.image_url} alt={project.title} className="h-full w-full object-cover object-top" />
          )}
        </div>
      </div>

      <h1 className="mt-8 text-3xl font-bold text-white">{project.title}</h1>
      {project.description && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{project.description}</p>}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {project.demo_url && (
          <Button as="a" href={project.demo_url} target="_blank" rel="noreferrer">Voir le projet en ligne</Button>
        )}
        {project.code_url && (
          <Button as="a" href={project.code_url} target="_blank" rel="noreferrer" variant="outline">Voir le code</Button>
        )}
        {!hasLinks && <p className="text-sm text-muted">Ce projet n'est pas encore disponible en ligne.</p>}
      </div>
    </section>
  );
}
