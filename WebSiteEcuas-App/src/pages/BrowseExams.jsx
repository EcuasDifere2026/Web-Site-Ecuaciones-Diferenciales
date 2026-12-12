import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ChoiceChips from '../components/ChoiceChips';
import ExamRow from '../components/ExamRow';
import MathLoader from '../components/MathLoader';
import { usePageTitle } from '../components/usePageTitle';
import { EXAM_NAMES, fixedVariant, hasVariant, periodLabel, periodOrder, SEMESTERS } from '../data/examOptions';
import { fetchAllPublishedExams } from '../data/examsApi';

// Dos formas de buscar, guardadas en la URL para poder volver o compartir el enlace:
//   Por semestre: /exams?anio=2025&semestre=II  → los exámenes de ese periodo, agrupados por parcial
//   Por parcial:  /exams?vista=parcial&parcial=Segundo+Parcial → ese parcial en todos los periodos
const VIEWS = [
  { value: 'periodo', label: 'Por semestre' },
  { value: 'parcial', label: 'Por examen' },
];

const periodKey = ({ year, semester }) => `${year}-${semester}`;

// Agrupa una lista ya ordenada sin cambiar el orden: [{ key, items }]
function groupBy(items, keyOf) {
  const groups = [];
  for (const item of items) {
    const key = keyOf(item);
    if (groups.at(-1)?.key !== key) groups.push({ key, items: [] });
    groups.at(-1).items.push(item);
  }
  return groups;
}

function GroupHeading({ children, count }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2.5">
      <h3 className="font-display text-heading font-semibold text-ink">{children}</h3>
      <span className="font-sans tabular-nums text-small text-neutral-500">
        {count === 1 ? '1 examen' : `${count} exámenes`}
      </span>
    </div>
  );
}

function Message({ children }) {
  return <div className="border-y border-neutral-300 py-12 text-neutral-600">{children}</div>;
}

export default function BrowseExams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [result, setResult] = useState({ status: 'loading', exams: [] });
  const [attempt, setAttempt] = useState(0);

  usePageTitle('Exámenes');

  useEffect(() => {
    let cancelled = false;
    fetchAllPublishedExams()
      .then(exams => !cancelled && setResult({ status: 'ready', exams }))
      .catch(() => !cancelled && setResult({ status: 'failed', exams: [] }));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = () => {
    setResult({ status: 'loading', exams: [] });
    setAttempt(count => count + 1);
  };

  // Cambiar de vista o de opción reemplaza la entrada del historial: "atrás" sale de la lista
  const updateParams = values =>
    setSearchParams(
      () => {
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(values)) params.set(key, value);
        return params;
      },
      { replace: true }
    );

  const { exams } = result;
  const view = searchParams.get('vista') === 'parcial' ? 'parcial' : 'periodo';

  // --- Por semestre ---
  const periods = groupBy(exams, periodKey).map(group => ({
    ...group.items[0],
    key: group.key,
    count: group.items.length,
  }));
  const urlPeriod = { year: Number(searchParams.get('anio')), semester: searchParams.get('semestre') };
  const urlPeriodValid = Number.isInteger(urlPeriod.year) && SEMESTERS.some(s => s.id === urlPeriod.semester);
  // Sin periodo en la URL se abre el más reciente que tenga exámenes
  const selectedPeriod = urlPeriodValid ? urlPeriod : periods[0];
  const periodOptions = periods.map(period => ({ value: period.key, label: periodLabel(period), count: period.count }));
  // Un periodo vacío pedido por enlace también aparece, para que se vea cuál está elegido
  if (selectedPeriod && !periods.some(period => period.key === periodKey(selectedPeriod))) {
    periodOptions.push({ value: periodKey(selectedPeriod), label: periodLabel(selectedPeriod), count: 0 });
    periodOptions.sort((a, b) => b.value.localeCompare(a.value, 'es', { numeric: true }));
  }
  const periodExams = selectedPeriod ? exams.filter(exam => periodKey(exam) === periodKey(selectedPeriod)) : [];
  // Periodo con exámenes más cercano al elegido, para sugerirlo cuando el elegido está vacío
  const nearestPeriod =
    selectedPeriod &&
    periods.reduce(
      (best, period) =>
        !best ||
        Math.abs(periodOrder(period) - periodOrder(selectedPeriod)) <
          Math.abs(periodOrder(best) - periodOrder(selectedPeriod))
          ? period
          : best,
      null
    );

  // --- Por parcial ---
  const nameOptions = EXAM_NAMES.map(name => ({
    value: name,
    label: name,
    count: exams.filter(exam => exam.name === name).length,
  }));
  const urlName = searchParams.get('parcial');
  const selectedName = EXAM_NAMES.includes(urlName)
    ? urlName
    : (nameOptions.find(option => option.count > 0)?.value ?? EXAM_NAMES[0]);
  const nameExams = exams.filter(exam => exam.name === selectedName);

  const selectPeriod = key => {
    const [year, semester] = key.split('-');
    updateParams({ anio: year, semestre: semester });
  };

  const selectView = value =>
    value === 'parcial'
      ? updateParams({ vista: 'parcial', parcial: selectedName })
      : selectedPeriod
        ? updateParams({ anio: selectedPeriod.year, semestre: selectedPeriod.semester })
        : updateParams({});

  let content;
  if (result.status === 'loading') {
    content = <MathLoader label="Cargando exámenes…" className="border-y border-neutral-300 py-12" />;
  } else if (result.status === 'failed') {
    content = (
      <Message>
        <p>No se pudieron cargar los exámenes. Revisa tu conexión e inténtalo de nuevo.</p>
        <button
          type="button"
          onClick={retry}
          className="mt-4 rounded-control bg-ink px-5 py-2.5 text-small font-semibold text-white transition-colors duration-150 hover:bg-neutral-700"
        >
          Reintentar
        </button>
      </Message>
    );
  } else if (exams.length === 0) {
    content = (
      <Message>
        <p>Todavía no hay exámenes publicados. Vuelve pronto.</p>
      </Message>
    );
  } else if (view === 'periodo') {
    content = (
      <>
        <ChoiceChips
          label="Semestre"
          options={periodOptions}
          selected={selectedPeriod && periodKey(selectedPeriod)}
          onSelect={selectPeriod}
        />
        <div className="mt-8">
          {periodExams.length === 0 ? (
            <Message>
              <p>Aún no hay exámenes de {periodLabel(selectedPeriod)}.</p>
              {nearestPeriod && (
                <button
                  type="button"
                  onClick={() => selectPeriod(nearestPeriod.key)}
                  className="mt-3 font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Ver {periodLabel(nearestPeriod)} ({nearestPeriod.count}) →
                </button>
              )}
            </Message>
          ) : (
            <div className="space-y-10">
              {groupBy(periodExams, exam => exam.name).map(group => (
                <section key={group.key}>
                  <GroupHeading count={group.items.length}>{group.key}</GroupHeading>
                  <ul>
                    {group.items.map(exam => (
                      <ExamRow
                        key={exam.id}
                        exam={exam}
                        title={hasVariant(exam.name) ? exam.variant : fixedVariant(exam.name)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </>
    );
  } else {
    content = (
      <>
        <ChoiceChips label="Examen" options={nameOptions} selected={selectedName} onSelect={name => updateParams({ vista: 'parcial', parcial: name })} />
        <div className="mt-8">
          {nameExams.length === 0 ? (
            <Message>
              <p>Aún no hay exámenes de {selectedName}.</p>
            </Message>
          ) : (
            <div className="space-y-10">
              {groupBy(nameExams, periodKey).map(group => (
                <section key={group.key}>
                  <GroupHeading count={group.items.length}>{periodLabel(group.items[0])}</GroupHeading>
                  <ul>
                    {group.items.map(exam => (
                      <ExamRow
                        key={exam.id}
                        exam={exam}
                        title={hasVariant(exam.name) ? exam.variant : fixedVariant(exam.name)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="grow">
        <div className="mx-auto max-w-page px-gutter pb-section pt-8 sm:pt-section-sm">
          <h1 className="font-display text-title font-semibold text-ink">Exámenes</h1>
          <p className="mt-2 max-w-prose text-neutral-600 sm:mt-3">
            Búscalos por semestre, o por examen (parcial, reposición o suficiencia) para practicar el mismo de varios años.
          </p>

          {/* Vista: por semestre o por parcial */}
          <div className="mt-6 flex border-b border-neutral-300 sm:mt-8" role="group" aria-label="Buscar exámenes">
            {VIEWS.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectView(option.value)}
                aria-pressed={view === option.value}
                className={`-mb-px border-b-2 px-4 py-3 text-small font-semibold transition-colors duration-150 ${
                  view === option.value
                    ? 'border-accent text-accent'
                    : 'border-transparent text-neutral-500 hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-6">{content}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
