import theme from '../../config/theme';
import profile from '../../data/profile';
import { Section } from '../ui';

const Openings = () => (
  <Section>
    <p className={`border-y border-gray-200 py-4 ${theme.body}`}>{profile.openings}</p>
  </Section>
);

export default Openings;
