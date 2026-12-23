import avatar from '../../assets/images/avatar.jpg';
import theme from '../../config/theme';
import profile from '../../data/profile';
import { Link } from '../ui';

const Bio = () => (
  <section className="flex flex-col gap-8 md:flex-row md:gap-12">
    <div className="flex shrink-0 flex-col items-center">
      <img
        src={avatar}
        alt={profile.name}
        className="h-40 w-40 rounded-full border border-gray-200 object-cover md:h-44 md:w-44"
      />
      <div className="mt-5 flex gap-5 text-lg">
        {profile.socials.map(({ label, href, icon }) => (
          <Link key={label} link={href} aria-label={label} title={label} className="text-gray-500 transition-colors hover:text-gray-900">
            <i className={icon} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>

    <div>
      <h1 className={`mb-4 ${theme.pageTitle}`}>{profile.name}</h1>
      <p className={theme.body}>{profile.bio}</p>
    </div>
  </section>
);

export default Bio;
