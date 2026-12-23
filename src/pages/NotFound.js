import { Link } from 'react-router-dom';
import { PageShell } from '../components/layout';
import theme from '../config/theme';

const NotFound = () => (
  <PageShell>
    <h1 className={theme.pageTitle}>404</h1>
    <p className={`my-4 ${theme.body}`}>Page not found</p>
    <Link to="/" className={`text-sm ${theme.link}`}>Home</Link>
  </PageShell>
);

export default NotFound;
