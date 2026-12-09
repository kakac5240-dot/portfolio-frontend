import { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import ProjectCard from './ProjectCard';

const PER_PAGE = 3;

// Section « projets en vedette » de la page d'accueil
export default function Projects({ projects }) {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(projects.length / PER_PAGE);
  const visible = projects.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <section id="projets" className="border-y border-line bg-surface/60 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Projets en vedette" title="Quelques-unes de mes réalisations" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={page * PER_PAGE + i} />
          ))}
        </div>

        {pages >= 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                className={`h-1.5 w-1.5 rounded-full ${i === page ? 'bg-primary' : 'bg-line'}`}
              />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Button as={Link} to="/projets" variant="outline">Voir tous les projets</Button>
        </div>
      </div>
    </section>
  );
}
