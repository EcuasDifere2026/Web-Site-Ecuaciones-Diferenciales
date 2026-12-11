import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YearSelector from '../components/YearSelector';
import SemesterSelector from '../components/SemesterSelector';
import FilterSelector from '../components/FilterSelector';
import ExamTypeList from '../components/ExamTypeList';
import MathLoader from '../components/MathLoader';
import { currentPeriod, EXAM_NAMES, hasVariant, SEMESTERS, VARIANTS } from '../data/examOptions';
import { fetchPublishedPeriods } from '../data/examsApi';

// Los filtros viven en la URL (/exams?anio=2025&semestre=II&examen=...): al volver de un examen,
// recargar o compartir el enlace se ve la misma lista
const pick = (value, options) => (options.includes(value) ? value : 'Todos');

export default function BrowseExams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const year = Number(searchParams.get('anio'));
  const semester = searchParams.get('semestre');
  const hasPeriod = Number.isInteger(year) && year > 0 && SEMESTERS.some(s => s.id === semester);
  const selectedName = pick(searchParams.get('examen'), EXAM_NAMES);
  const selectedVariant = pick(searchParams.get('tipo'), VARIANTS);

  const [showAdvanced, setShowAdvanced] = useState(selectedName !== 'Todos' || selectedVariant !== 'Todos');

  // Sin periodo en la URL se abre el más reciente que tenga exámenes, no uno que quizá esté vacío
  useEffect(() => {
    if (hasPeriod) return;
    let cancelled = false;

    const openPeriod = ({ year, semester }) => {
      if (cancelled) return;
      setSearchParams(
        params => {
          params.set('anio', year);
          params.set('semestre', semester);
          return params;
        },
        { replace: true }
      );
    };

    fetchPublishedPeriods()
      .then(periods => openPeriod(periods[0] ?? currentPeriod()))
      .catch(() => openPeriod(currentPeriod()));

    return () => {
      cancelled = true;
    };
  }, [hasPeriod, setSearchParams]);

  // Cambiar un filtro reemplaza la entrada del historial: "atrás" sale de la lista, no deshace filtros
  const setParam = (key, value) =>
    setSearchParams(
      params => {
        if (value === 'Todos') params.delete(key);
        else params.set(key, value);
        return params;
      },
      { replace: true }
    );

  // La reposición no tiene tipo: con ese examen elegido el filtro de tipo se esconde y no se aplica
  const showVariant = hasVariant(selectedName);
  const variant = showVariant ? selectedVariant : 'Todos';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="grow">
        <div className="mx-auto max-w-page px-gutter pb-section pt-section-sm">
          <h1 className="font-display text-title font-semibold text-ink">
            Selecciona un examen
          </h1>
          <p className="mt-3 max-w-prose text-neutral-600">
            Elige el año y el semestre para ver los exámenes disponibles.
          </p>

          {!hasPeriod ? (
            <MathLoader label="Buscando los exámenes más recientes…" className="mt-10 border-y border-neutral-300 py-12" />
          ) : (
            <>
              {/* Filtros: año y semestre */}
              <div className="mt-10 border-y border-neutral-300 py-6">
                <div className="flex flex-wrap gap-x-10 gap-y-5">
                  <YearSelector selectedYear={year} onSelectYear={value => setParam('anio', value)} />
                  <SemesterSelector
                    selectedSemester={semester}
                    onSelectSemester={value => setParam('semestre', value)}
                  />
                </div>

                {/* Filtros avanzados: qué examen (parcial o reposición) y de qué tipo */}
                <div className="mt-5 border-t border-neutral-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    aria-expanded={showAdvanced}
                    className="flex items-center gap-2 text-small font-semibold text-neutral-600 transition-colors duration-150 hover:text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={`text-caption transition-transform duration-150 ${showAdvanced ? 'rotate-90' : ''}`}
                    >
                      ▶
                    </span>
                    Filtros avanzados
                    {[selectedName, variant]
                      .filter(choice => choice !== 'Todos')
                      .map(choice => (
                        <span key={choice} className="rounded-pill bg-accent/10 px-2 py-0.5 text-caption text-accent">
                          {choice}
                        </span>
                      ))}
                  </button>

                  {showAdvanced && (
                    <div className="mt-4 flex flex-wrap gap-x-10 gap-y-5">
                      <FilterSelector
                        title="Examen"
                        options={EXAM_NAMES}
                        selected={selectedName}
                        onSelect={value => setParam('examen', value)}
                      />
                      {showVariant && (
                        <FilterSelector
                          title="Tipo"
                          options={VARIANTS}
                          selected={selectedVariant}
                          onSelect={value => setParam('tipo', value)}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Lista de exámenes */}
              <ExamTypeList year={year} semester={semester} name={selectedName} variant={variant} />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
