import theme from '../../config/theme';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects }) => (
  <div className={theme.list}>
    {projects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </div>
);

export default ProjectList;
