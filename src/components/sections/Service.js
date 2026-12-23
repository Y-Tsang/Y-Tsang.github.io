import { Fragment } from 'react';
import theme from '../../config/theme';
import service, { conferenceSites } from '../../data/service';
import { Link, Section } from '../ui';

const Year = ({ conference, value }) => {
  const year = value.replace('*', '');

  return (
    <>
      <Link link={conferenceSites[conference](year)}>{year}</Link>
      {value.slice(year.length)}
    </>
  );
};

const Service = () => (
  <Section title="Service">
    <ul className={theme.list}>
      {service.map(({ role, conferences, footnote }) => (
        <li key={role} className="py-3 md:flex md:gap-6">
          <div className="text-sm font-medium leading-7 text-gray-900 md:w-56 md:shrink-0">{role}</div>
          <div className={theme.body}>
            <ul>
              {conferences.map(({ name, years, note }) => (
                <li key={name}>
                  {name}{' '}
                  {years.map((year, index) => (
                    <Fragment key={year}>
                      {index > 0 && ', '}
                      <Year conference={name} value={year} />
                    </Fragment>
                  ))}
                  {note && ` (${note})`}
                </li>
              ))}
            </ul>
            {footnote && <p className="text-xs leading-6 text-gray-500">{footnote}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Service;
