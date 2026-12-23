import theme from '../../config/theme';
import funding from '../../data/funding';
import { Section } from '../ui';

const Funding = () => (
  <Section title="Funding" intro={funding.acknowledgement}>
    <ul className={theme.list}>
      {funding.grants.map(({ title, source, amount }) => (
        <li key={title} className="flex items-baseline justify-between gap-6 py-3 text-sm">
          <div>
            <div className="font-medium text-gray-900">{title}</div>
            <div className="mt-1 text-xs text-gray-500">{source}</div>
          </div>
          <div className="whitespace-nowrap text-gray-700">{amount}</div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Funding;
