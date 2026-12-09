import { useOutletContext } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';

export default function Home() {
  const { profile, stats, technologies, skills, projects, testimonials, social_links } = useOutletContext();

  return (
    <>
      <Hero profile={profile} technologies={technologies} skills={skills} />
      <About profile={profile} stats={stats} />
      {skills.length > 0 && <Skills skills={skills} />}
      {projects.length > 0 && <Projects projects={projects} />}
      <Contact profile={profile} testimonials={testimonials} socialLinks={social_links} />
    </>
  );
}
