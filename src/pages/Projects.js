import { useState } from 'react';
import { PageShell } from '../components/layout';
import { IntentFigure, ProjectList, Section } from '../components/ui';
import theme from '../config/theme';
import projects from '../data/projects';

const Projects = () => {
  const [activeId, setActiveId] = useState(null);
  const visibleProjects = projects.filter(({ categories = [] }) => activeId === null || categories.includes(activeId));
  const years = [...new Set(visibleProjects.map(({ year }) => year))];

  return (
    <PageShell className="space-y-12">
      <header>
        <h1 className={`mb-6 ${theme.pageTitle}`}>Projects</h1>
        <IntentFigure activeId={activeId} onSelect={setActiveId} />
      </header>

      {years.map((year) => (
        <Section key={year} title={year}>
          <ProjectList projects={visibleProjects.filter((project) => project.year === year)} />
        </Section>
      ))}
    </PageShell>
  );
};

export default Projects;
