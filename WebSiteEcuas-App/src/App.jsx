import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import BrowseExams from './pages/BrowseExams';
import ExamPage from './pages/ExamPage';
import NotFound from './pages/NotFound';

// El panel de administración se descarga solo al entrar a /admin; ningún enlace del sitio lleva ahí
const AdminApp = lazy(() => import('./admin/AdminApp'));
// Al pasar a otra página se empieza desde arriba; si no, la nueva abría a la altura de la anterior.
// Solo cambia de página la ruta: los filtros de /exams (?anio=...) no mueven el scroll.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exams" element={<BrowseExams />} />
        {/* /exam sin id no es un examen: lleva a la lista */}
        <Route path="/exam" element={<Navigate to="/exams" replace />} />
        <Route path="/exam/:examId" element={<ExamPage />} />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={null}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
