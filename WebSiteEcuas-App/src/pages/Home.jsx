import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { periodPath } from '../data/examOptions';
import { fetchPublishedPeriods } from '../data/examsApi';
import { usePageTitle } from '../components/usePageTitle';

// Cómo sacarle provecho al banco: practicar sin la solución y compararla al final
const studySteps = [
  {
    title: 'Elige el examen',
    text: 'Busca el parcial que vas a presentar en los semestres anteriores. Están organizados por año y semestre, desde 2023.',
  },
  {
    title: 'Resuélvelo sin solución',
    text: 'Abre la versión «Sin solución» y resuélvelo por tu cuenta, como si fuera el examen. Si prefieres papel, descárgalo en PDF e imprímelo.',
  },
  {
    title: 'Compara con la solución',
    text: 'Cuando termines, cambia a «Con solución» (si el examen la tiene) y revisa ejercicio por ejercicio. Donde te equivocaste está lo que te falta repasar.',
  },
];

// Periodos que se muestran en el inicio; el resto se encuentra en la lista de exámenes
const MAX_PERIODS = 6;

// Acceso directo a la lista de cada semestre con exámenes, en lugar de pasar por los filtros
function PeriodShortcuts() {
  const [state, setState] = useState({ status: 'loading', periods: [] });

  useEffect(() => {
    let cancelled = false;
    fetchPublishedPeriods()
      .then(periods => !cancelled && setState({ status: 'ready', periods }))
      .catch(() => !cancelled && setState({ status: 'failed', periods: [] }));
    return () => {
      cancelled = true;
    };
  }, []);

  const periods = state.periods.slice(0, MAX_PERIODS);
  const hasMore = state.periods.length > MAX_PERIODS;

  return (
    <div className="rounded-panel border border-white/15 bg-white/5 p-5 sm:p-6">
      <h2 className="font-sans text-label font-medium uppercase text-neutral-300">
        Exámenes de la cátedra por semestre
      </h2>

      {state.status === 'loading' && (
        <ul aria-busy="true" aria-label="Cargando semestres" className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {Array.from({ length: 4 }, (_, index) => (
            <li key={index} className="h-14 rounded-control bg-white/10" />
          ))}
        </ul>
      )}

      {state.status !== 'loading' && periods.length === 0 && (
        <p className="mt-4 text-small text-neutral-300">
          {state.status === 'failed'
            ? 'No se pudieron cargar los semestres. Entra a la lista para buscar por año y semestre.'
            : 'Pronto habrá exámenes aquí.'}
        </p>
      )}

      {periods.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {periods.map(period => (
            <li key={`${period.year}_${period.semester}`}>
              <Link
                to={periodPath(period.year, period.semester)}
                className="group flex min-h-14 items-center justify-between gap-4 rounded-control bg-white/5 px-4 py-3 transition-colors duration-150 hover:bg-white/15 focus-visible:outline-white"
              >
                <span className="font-semibold text-white">
                  {period.year} · Semestre {period.semester}
                </span>
                <span className="shrink-0 font-sans tabular-nums text-small text-neutral-300 group-hover:text-white">
                  {period.count === 1 ? '1 examen' : `${period.count} exámenes`}
                  <span aria-hidden="true"> →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {(hasMore || state.status === 'failed') && (
        <Link
          to="/exams"
          className="mt-4 inline-block text-small font-semibold text-accent-soft underline-offset-4 hover:underline"
        >
          Ver todos los semestres<span aria-hidden="true"> →</span>
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  usePageTitle(null);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="grow">
        {/* Hero oscuro. Celular: una columna. Tablet: título arriba y semestres en dos columnas.
            PC: título a la izquierda y semestres a la derecha */}
        <section className="relative overflow-hidden bg-ink text-white">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div
            className="absolute -top-40 left-1/3 h-130 w-205 -translate-x-1/2 rounded-pill bg-accent/50 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-page gap-x-12 gap-y-10 px-gutter pb-section-sm pt-section-sm sm:pb-section lg:grid-cols-12 lg:items-center lg:py-section">
            <div className="lg:col-span-7">
              {/* En PC comparte la fila con los semestres: con el tamaño display ocupaba cuatro líneas */}
              <h1 className="font-display text-display font-semibold text-white lg:text-title">
                Exámenes de Ecuaciones Diferenciales,{' '}
                <em className="font-normal text-accent-soft">en un solo lugar</em>.
              </h1>

              <p className="mt-6 max-w-prose text-lead text-neutral-300 sm:mt-8">
                Los parciales de semestres anteriores del curso del TEC, para verlos en línea o
                descargarlos en PDF.
              </p>

              <Link
                to="/exams"
                className="mt-8 inline-flex items-center gap-2 rounded-control bg-crimson px-6 py-3 font-semibold text-white transition-colors duration-150 hover:bg-crimson-dark focus-visible:outline-white sm:mt-10"
              >
                Ver exámenes
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="lg:col-span-5">
              <PeriodShortcuts />
            </div>
          </div>
        </section>

        {/* Cómo estudiar: título en una columna angosta, pasos numerados en la ancha */}
        <section className="mx-auto grid max-w-page gap-x-12 gap-y-8 px-gutter py-section lg:grid-cols-12 lg:py-section-lg">
          <div className="lg:col-span-4">
            <h2 className="font-display text-title font-semibold text-ink">Cómo estudiar con el banco</h2>
            <p className="mt-4 max-w-prose text-neutral-600">
              Los exámenes anteriores son la mejor práctica para el parcial, si los usas bien.
            </p>
          </div>

          <ol className="border-t-2 border-crimson lg:col-span-8">
            {studySteps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-x-8 gap-y-2 border-b border-neutral-200 py-6 sm:grid-cols-[3rem_1fr] sm:py-8"
              >
                <span className="pt-1.5 font-sans tabular-nums text-small text-neutral-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-heading font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-prose text-neutral-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </div>
  );
}
