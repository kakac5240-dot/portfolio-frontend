import SectionTitle from '../ui/SectionTitle';
import ProgressBar from '../ui/ProgressBar';

export default function Skills({ skills }) {
  return (
    <section id="competences" className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle eyebrow="Mes compétences" title="Technologies que je maîtrise" />
      <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <ProgressBar key={skill.id} label={skill.name} value={skill.level} icon={skill.icon} />
        ))}
      </div>
    </section>
  );
}
