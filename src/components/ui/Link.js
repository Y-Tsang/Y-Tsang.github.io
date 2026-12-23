import theme from '../../config/theme';

const Link = ({ children, link, className = theme.link, ...props }) => (
  <a href={link} className={className} target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);

export default Link;
