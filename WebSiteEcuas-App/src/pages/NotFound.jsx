import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { usePageTitle } from '../components/usePageTitle';

// Cualquier dirección que no existe (mal escrita o de una versión vieja del sitio)
export default function NotFound() {
  usePageTitle('Página no encontrada');

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex grow items-center justify-center px-gutter py-section">
        <div className="text-center">
          <p aria-hidden="true" className="font-display text-display italic text-neutral-300">∅</p>
          <h1 className="mt-4 font-display text-heading font-semibold text-ink">Página no encontrada</h1>
          <p className="mt-2 text-neutral-600">Esta dirección no existe en el sitio.</p>
          <Link
            to="/exams"
            className="mt-8 inline-block rounded-control bg-ink px-6 py-3 font-semibold text-white transition-colors duration-150 hover:bg-accent-dark"
          >
            Ver exámenes<span aria-hidden="true"> →</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
