const context = require.context('./', true, /^\.\/(?!_)[^/]+\/index\.js$/);

const loadProject = (path) => {
  const project = context(path).default;

  return {
    ...project,
    id: path.split('/')[1],
    year: project.date.slice(0, 4),
    fullTitle: project.name ? `${project.name}: ${project.title}` : project.title,
  };
};

const projects = context
  .keys()
  .map(loadProject)
  .sort((a, b) => b.date.localeCompare(a.date));

export const selectedProjects = projects.filter((project) => project.selected);

export default projects;
