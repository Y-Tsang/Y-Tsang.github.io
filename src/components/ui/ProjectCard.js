import { Fragment } from 'react';
import people from '../../data/people';
import profile from '../../data/profile';
import Link from './Link';
import Thumbnail from './Thumbnail';

const KEYWORD_COLORS = [
  'border-red-200 bg-red-50 text-red-700',
  'border-orange-200 bg-orange-50 text-orange-700',
  'border-yellow-200 bg-yellow-50 text-yellow-700',
  'border-green-200 bg-green-50 text-green-700',
  'border-blue-200 bg-blue-50 text-blue-700',
  'border-purple-200 bg-purple-50 text-purple-700',
];

const Author = ({ author }) => {
  const name = author.replace(/\*$/, '');
  const suffix = author.slice(name.length);
  const className = name === profile.authorName ? 'font-semibold text-gray-900' : '';

  return (
    <>
      {people[name] ? (
        <Link link={people[name]} className={`${className} hover:text-gray-900 hover:underline`}>{name}</Link>
      ) : (
        <span className={className}>{name}</span>
      )}
      {suffix}
    </>
  );
};

const ProjectCard = ({ project }) => {
  const { name, title, fullTitle, authors, thumbnails = [], keywords = [], awards = [], links = {}, venue } = project;
  const linkEntries = Object.entries(links);
  const thumbnail = <Thumbnail images={thumbnails} alt={fullTitle} />;

  return (
    <article className="grid gap-4 py-6 md:grid-cols-[15rem_1fr] md:gap-6">
      <div>
        {linkEntries.length > 0 ? (
          <Link link={linkEntries[0][1]} className="block">{thumbnail}</Link>
        ) : thumbnail}
      </div>

      <div className="space-y-2 text-xs leading-5 text-gray-600">
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          {name && <><i>{name}</i>: </>}
          {title}
        </h3>

        <p>
          {authors.map((author, index) => (
            <Fragment key={author}>
              {index > 0 && ', '}
              <Author author={author} />
            </Fragment>
          ))}
        </p>

        <div>
          <div className="flex items-center gap-2 font-medium text-gray-800">
            {venue.logo && <img src={venue.logo} alt="" className="h-5" />}
            {venue.name}{venue.note && ` (${venue.note})`}
          </div>
          {venue.fullName && <p className="mt-1 italic">{venue.fullName}</p>}
        </div>

        {awards.map((award) => (
          <p key={award} className="font-medium text-amber-700">
            <i className="fas fa-award mr-1.5" aria-hidden="true" />
            {award}
          </p>
        ))}

        {keywords.length > 0 && (
          <ul className="flex flex-wrap gap-1">
            {keywords.map((keyword, index) => (
              <li
                key={keyword}
                className={`rounded-full border px-1.5 text-[10px] font-medium leading-4 ${KEYWORD_COLORS[index % KEYWORD_COLORS.length]}`}
              >
                {keyword}
              </li>
            ))}
          </ul>
        )}

        {linkEntries.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 font-medium">
            {linkEntries.map(([label, url]) => (
              <Link key={label} link={url}>{label}</Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
