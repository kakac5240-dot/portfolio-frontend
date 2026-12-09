import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import Button from '../ui/Button';

// Fenêtre de détail d'un projet : image en grand, description et liens
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const hasLinks = project.demo_url || project.code_url;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-black/70 p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-bg/80 text-white hover:bg-bg"
        >
          <FaTimes />
        </button>

        <div className="h-56 bg-gradient-to-br from-primary/40 to-indigo-900/50 sm:h-72">
          {project.image_url && (
            <img src={project.image_url} alt={project.title} className="h-full w-full object-cover object-top" />
          )}
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          {project.description && <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demo_url && (
              <Button as="a" href={project.demo_url} target="_blank" rel="noreferrer">
                Voir le projet en ligne
              </Button>
            )}
            {project.code_url && (
              <Button as="a" href={project.code_url} target="_blank" rel="noreferrer" variant="outline">
                Voir le code
              </Button>
            )}
            {!hasLinks && <p className="text-sm text-muted">Ce projet n'est pas encore disponible en ligne.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
