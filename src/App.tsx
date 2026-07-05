import { Route, Routes, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Collections from './pages/Collections';
import Patterns from './pages/Patterns';
import Workshops from './pages/Workshops';
import About from './pages/About';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

function NotFound() {
  return <section className="px-6 py-40 text-center"><h1 className="serif text-7xl font-black">Oops, wrong stitch.</h1><p className="mt-4 font-bold text-[#5c5363]">This page does not exist.</p><Link className="mt-8 inline-flex rounded-full bg-pink-500 px-8 py-4 font-black text-white" to="/">Back Home</Link></section>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/patterns" element={<Patterns />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/about" element={<About />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
