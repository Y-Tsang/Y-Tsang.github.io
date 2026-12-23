import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import theme from '../../config/theme';
import profile from '../../data/profile';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/vision', label: 'Vision' },
  { path: '/showcase', label: 'Showcase' },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const links = NAV_ITEMS.map(({ path, label }) => (
    <NavLink
      key={path}
      to={path}
      end={path === '/'}
      onClick={close}
      className={({ isActive }) => `py-2 text-sm transition-colors ${isActive ? 'font-medium text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
    >
      {label}
    </NavLink>
  ));

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className={theme.container}>
        <div className="flex h-14 items-center justify-between">
          <Link to="/" onClick={close} className="font-semibold tracking-tight text-gray-900">
            {profile.name}
          </Link>

          <div className="hidden gap-7 md:flex">{links}</div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
            className="-mr-2 p-2 text-gray-600 hover:text-gray-900 md:hidden"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        {isOpen && <div className="flex flex-col border-t border-gray-200 py-2 md:hidden">{links}</div>}
      </div>
    </nav>
  );
};

export default Navigation;
