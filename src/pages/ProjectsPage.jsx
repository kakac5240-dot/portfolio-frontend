import { useOutletContext } from 'react-router-dom';
import SectionTitle from '../components/ui/SectionTitle';
import ProjectCard from '../components/sections/ProjectCard';

// Page « Tous mes projets »
export default function ProjectsPage() {
  const { projects } = useOutletContext();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <SectionTitle eyebrow="Portfolio" title="Tous mes projets" />
      {projects.length === 0 ? (
        <p className="text-center text-muted">Aucun projet pour le moment.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
