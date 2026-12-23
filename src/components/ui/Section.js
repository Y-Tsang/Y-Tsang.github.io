import theme from '../../config/theme';

const Section = ({ title, intro, children }) => (
  <section>
    {title && <h2 className={`mb-4 ${theme.sectionTitle}`}>{title}</h2>}
    {intro && <p className={`mb-5 ${theme.body}`}>{intro}</p>}
    {children}
  </section>
);

export default Section;
