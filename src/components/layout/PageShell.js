import theme from '../../config/theme';

const PageShell = ({ children, className = '' }) => (
  <main className={`${theme.container} py-12 ${className}`}>
    {children}
  </main>
);

export default PageShell;
