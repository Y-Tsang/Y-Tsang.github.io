import theme from '../../config/theme';
import profile from '../../data/profile';

const Footer = () => (
  <footer className="border-t border-gray-200">
    <div className={`${theme.container} flex flex-col gap-1 py-6 text-xs text-gray-500 sm:flex-row sm:justify-between`}>
      <p>&copy; {new Date().getFullYear()} {profile.name}.</p>
      <p>Designed and developed by {profile.name}.</p>
    </div>
  </footer>
);

export default Footer;
