import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { getSubjectById } from './data/subjects';

const Certifications = lazy(() => import('./pages/Certifications'));
const Resources = lazy(() => import('./pages/Resources'));
const Roadmaps = lazy(() => import('./pages/Roadmaps'));
const Assessment = lazy(() => import('./pages/Assessment'));
const Result = lazy(() => import('./pages/Result'));
const Certificate = lazy(() => import('./pages/Certificate'));
const Verify = lazy(() => import('./pages/Verify'));
const NotFound = lazy(() => import('./pages/NotFound'));

const getPageTitle = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  if (clean === '/') {
    return 'Pages4Dev | The Global Standard for Tech Skills';
  }
  if (clean === '/assessments' || clean === '/certifications') {
    return 'Certifications | Pages4Dev';
  }
  if (clean === '/resources') {
    return 'Resources | Pages4Dev';
  }
  if (clean === '/roadmaps') {
    return 'Learning Roadmaps | Pages4Dev';
  }
  if (clean.startsWith('/resources/')) {
    const subjectId = clean.slice('/resources/'.length).split('/')[0];
    const subject = getSubjectById(subjectId);
    return subject
      ? `${subject.name} Study Guide | Pages4Dev`
      : 'Resources | Pages4Dev';
  }
  if (clean.startsWith('/assessment/')) {
    const subjectId = clean.slice('/assessment/'.length).split('/')[0];
    const subject = getSubjectById(subjectId);
    return subject
      ? `${subject.name} Exam | Pages4Dev`
      : 'Certifications | Pages4Dev';
  }
  if (clean.startsWith('/course/')) {
    const subjectId = clean.slice('/course/'.length).split('/')[0];
    const subject = getSubjectById(subjectId);
    return subject
      ? `${subject.name} Study Guide | Pages4Dev`
      : 'Resources | Pages4Dev';
  }
  if (clean === '/result') {
    return 'Exam Result | Pages4Dev';
  }
  if (clean === '/certificate') {
    return 'Certificate of Merit | Pages4Dev';
  }
  if (clean === '/verify' || clean.startsWith('/verify/')) {
    return 'Verify Certificate | Pages4Dev';
  }
  return 'Page Not Found | Pages4Dev';
};

const RouteMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getPageTitle(pathname);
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
      <RouteMeta />
      <Navbar />
      <main className="main-content">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assessments" element={<Certifications />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/:subjectId" element={<Resources />} />
            <Route path="/roadmaps" element={<Roadmaps />} />
            <Route path="/course/:subjectId" element={<CourseRedirect />} />
            <Route path="/assessment/:subjectId" element={<Assessment />} />
            <Route path="/result" element={<Result />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/verify/:token" element={<Verify />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
