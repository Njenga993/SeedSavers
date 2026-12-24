import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import PageError from './components/PageError';
import Home from './pages/Home';

// Every other page is downloaded only when someone opens it
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NewsEvents = lazy(() => import('./pages/NewsEvents'));
const BlogPage = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Resources = lazy(() => import('./pages/Resources'));
const SeedSchool = lazy(() => import('./pages/SeedSchool'));
const CommunitySeedBankPlatform = lazy(() => import('./pages/CommunitySeedBankPlatform'));
const IncubationProgramPage = lazy(() => import('./pages/IncubationProgramPage'));
const NewsletterPage = lazy(() => import('./pages/NewsletterPage'));
const VolunteerPage = lazy(() => import('./pages/VolunteerPage'));
const EventPopup = lazy(() => import('./components/EventPopup'));

// Start each new page at the top, or at the section named after the # in the link
const ScrollReset = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // The page may still be downloading, so look for the section for a few seconds
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target || ++tries > 40) window.clearInterval(timer);
      target?.scrollIntoView();
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
};

const Site = () => {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollReset />
      <a className="sn-skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="main-content" tabIndex={-1}>
        <PageError page={pathname}>
          <Suspense fallback={<div className="sn-page-wait" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/SeedSchool" element={<SeedSchool />} />
              <Route path="/CommunitySeedBankPlatform" element={<CommunitySeedBankPlatform />} />
              <Route path="/incubation-program" element={<IncubationProgramPage />} />
              <Route path="/volunteer" element={<VolunteerPage />} />
              <Route path="/newsletter" element={<NewsletterPage />} />
              <Route path="/news-events" element={<NewsEvents />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </PageError>
      </main>
      <ScrollToTopButton />
      <Footer />
      <Suspense fallback={null}>
        <EventPopup />
      </Suspense>
    </>
  );
};

const App = () => (
  <Router>
    <Site />
  </Router>
);

export default App;
