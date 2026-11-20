import { ArrowUpRight, Play, Trophy } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { useLanguage } from '@/i18n/LanguageContext';
import ProjectArtwork from './ProjectArtwork';

function ProjectCard({ project }: { project: Project }) {
  const { language, copy: { work: copy } } = useLanguage();
  const content = language === 'tr' ? project.tr : project;
  const label = (template: string) => template.replace('{title}', content.title);
  return (
    <article className={`project project-${project.id}`} id={project.id}>
      <div className={`project-visual ${project.imageFit === 'contain' ? 'visual-contained' : ''}`}>
        {project.image ? <img src={project.image} alt={content.imageAlt} loading="lazy" decoding="async" width="720" height="420" /> : project.visual ? <ProjectArtwork kind={project.visual} /> : null}
        {content.award && <span className="award-note"><Trophy size={13} aria-hidden="true" />{content.award}</span>}
      </div>
      <div className="project-meta">{content.context}</div>
      <h3>{content.title}</h3>
      <p>{content.description}</p>
      <ul className="project-tech" aria-label={label(copy.technologies)}>{content.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
      <div className="project-links">
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={label(copy.githubLabel)}>{copy.details}<ArrowUpRight size={15} aria-hidden="true" /></a>}
        {project.video && <a href={project.video} target="_blank" rel="noopener noreferrer" aria-label={label(copy.videoLabel)}>{copy.gameplay}<Play size={13} aria-hidden="true" /></a>}
        {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" aria-label={label(copy.storyLabel)}>{copy.story}<ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const { copy: { work: copy } } = useLanguage();
  return (
    <section className="projects-section page-width" id="projects" aria-labelledby="work-heading">
      <h2 className="projects-heading" id="work-heading">{copy.title}</h2>
      <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
      <a className="text-link all-code" href="https://github.com/OzanT1?tab=repositories" target="_blank" rel="noopener noreferrer">{copy.more}<ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>
  );
}
