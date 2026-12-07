import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';
import Icon from '@/components/shared/Icon';

import { projectAnchor, projects } from '@/constants/PortfolioData';

const ProjectsPage = () => (
  <LevelPageLayout
    levelId="projects"
    intro="Treasure collected along the way: finished builds, and quests still in progress."
  >
    <ul className="card-row">
      {projects.map((project) => (
        <li
          key={project.name}
          id={projectAnchor(project.name)}
          tabIndex={-1}
          className={project.featured ? 'card card--project card--half' : 'card card--project'}
        >
          <h2>{project.name}</h2>
          <p className="card__meta">
            {project.tag}
            {project.status && <span className="status-pill">{project.status}</span>}
          </p>
          <p>{project.description}</p>
          <ul className="chips" aria-label={`${project.name} stack`}>
            {project.stack.map((item) => (
              <li key={item} className="chip chip--gold">
                {item}
              </li>
            ))}
          </ul>
          {project.link ? (
            <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">
              {project.linkLabel}
              <Icon name="arrowRight" size={16} />
            </a>
          ) : (
            <span className="card__muted">{project.linkLabel}</span>
          )}
        </li>
      ))}
    </ul>
  </LevelPageLayout>
);

export default ProjectsPage;
