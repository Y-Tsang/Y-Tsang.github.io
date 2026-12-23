import { PageShell } from '../components/layout';
import theme from '../config/theme';
import vision from '../data/vision';

const Vision = () => (
  <PageShell className="space-y-10">
    <header>
      <p className="mb-3 text-sm text-gray-500">Research Vision</p>
      <h1 className={theme.pageTitle}>{vision.title}</h1>
      {vision.intro.map((text) => (
        <p key={text} className={`mt-4 ${theme.body}`}>{text}</p>
      ))}
    </header>

    <ol className={theme.list}>
      {vision.stages.map(({ id, title, scope, focus, paragraphs }) => (
        <li key={id} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:gap-6">
          <div className="text-sm leading-7 text-gray-500">
            {id} <span className="ml-1 font-medium text-gray-800">{scope}</span>
          </div>
          <div>
            <h2 className={theme.sectionTitle}>{title}</h2>
            <p className="mt-2 text-sm font-medium leading-6 text-gray-800">{focus}</p>
            {paragraphs.map((text) => (
              <p key={text} className={`mt-2 ${theme.body}`}>{text}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  </PageShell>
);

export default Vision;
