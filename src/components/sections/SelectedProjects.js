import { selectedProjects } from '../../data/projects';
import { ProjectList, Section } from '../ui';

const SelectedProjects = () => (
  <Section title="Selected Projects">
    <ProjectList projects={selectedProjects} />
  </Section>
);

export default SelectedProjects;
