import theme from '../../config/theme';
import updates from '../../data/updates';
import { Section } from '../ui';

const Updates = () => (
  <Section title="Updates">
    <ul className={`max-h-96 overflow-y-auto ${theme.list}`}>
      {updates.map(({ date, text }, index) => (
        <li key={`${date}-${index}`} className="py-3 md:flex md:gap-6">
          <div className="text-sm leading-7 text-gray-500 md:w-24 md:shrink-0">{date}</div>
          <div className={theme.body}>{text}</div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Updates;
