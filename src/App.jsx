import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { getSubjectById } from './data/subjects';

const Certifications = lazy(() => import('./pages/Certifications'));
const Resources = lazy(() => import('./pages/Resources'));
const Assessment = lazy(() => import('./pages/Assessment'));
const Result = lazy(() => import('./pages/Result'));
const Certificate = lazy(() => import('./pages/Certificate'));
const Verify = lazy(() => import('./pages/Verify'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const CourseRedirect = () => {
  const { subjectId } = useParams();
  const target = getSubjectById(subjectId);
  return <Navigate to={target ? `/resources/${target.id}` : '/resources/html'} replace />;
};

const PageLoader = () => (
  <div
    className="portal-container"
    style={{
      padding: '4rem 1.25rem',
      color: 'var(--ink-muted)',
      fontSize: '0.92rem',
    }}
  >
    Loading...
  </div>
);

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assessments" element={<Certifications />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/:subjectId" element={<Resources />} />
            <Route path="/course/:subjectId" element={<CourseRedirect />} />
            <Route path="/assessment/:subjectId" element={<Assessment />} />
            <Route path="/result" element={<Result />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/verify/:token" element={<Verify />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
