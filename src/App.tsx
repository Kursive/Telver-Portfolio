import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { MainLayout } from './layouts/MainLayout';
import Home from './pages/Home/Home';

// Everything except the home page is split into its own chunk
const Work = lazy(() => import('./pages/Work/Work'));
const About = lazy(() => import('./pages/About/About'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="work" element={<Work />} />
            {/* There are no case-study pages any more: a cover opens the case on Dprofile. Old /work/<slug> links land on /work. */}
            <Route path="work/:slug" element={<Navigate to="/work" replace />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LazyMotion>
  );
}
