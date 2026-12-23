import { Routes, Route } from 'react-router-dom';
import { Navigation, Footer } from './components/layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Projects from './pages/Projects';
import Showcase from './pages/Showcase';
import Vision from './pages/Vision';

const App = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navigation />
    <div className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
    <Footer />
  </div>
);

export default App;
