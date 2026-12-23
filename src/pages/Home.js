import { PageShell } from '../components/layout';
import { Bio, Openings, Updates, SelectedProjects, Service, Funding, Name } from '../components/sections';

const Home = () => (
  <PageShell className="space-y-14">
    <Bio />
    <Openings />
    <Updates />
    <SelectedProjects />
    <Service />
    <Funding />
    <Name />
  </PageShell>
);

export default Home;
