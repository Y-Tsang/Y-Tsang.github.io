import theme from '../../config/theme';
import profile from '../../data/profile';
import { Section } from '../ui';

const Name = () => (
  <Section title="My Name">
    <p className={theme.body}>{profile.aboutName}</p>
  </Section>
);

export default Name;
