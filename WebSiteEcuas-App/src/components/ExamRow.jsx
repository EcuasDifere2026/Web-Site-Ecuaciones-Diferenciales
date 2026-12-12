import { Link, useLocation } from 'react-router-dom';
import { getPdfDownloadUrl, getPdfFileName } from '../data/examsApi';
import { examLabel, periodLabel } from '../data/examOptions';
import { loadPdfViewer } from './loadPdfViewer';

function VersionBadge({ children, highlight }) {
  return (
    <span
      className={`rounded-pill px-2 py-0.5 text-caption font-medium ${
        highlight ? 'bg-success-soft text-success' : 'bg-neutral-100 text-neutral-600'
      }`}
    >
      {children}
    </span>
  );
}

// Una fila de la lista: toda la fila abre el examen y "Descargar" es la segunda acción.
// title es lo que no dice ya el grupo (el tipo dentro de un parcial, o el periodo dentro de un parcial).
export default function ExamRow({ exam, title }) {
  const location = useLocation();
  const onlySolution = !exam.pdfPath;
  const fullName = `${examLabel(exam)}, ${periodLabel(exam)}`;

  return (
    <li
      className="group relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-neutral-200 px-1 py-4 transition-colors duration-150 hover:bg-neutral-50 sm:px-3"
      // El visor de PDF pesa casi 2 MB: se empieza a bajar en cuanto el estudiante apunta a un examen
      onPointerEnter={loadPdfViewer}
    >
      <div className="min-w-0">
        <Link
          to={`/exam/${exam.id}`}
          // La página del examen vuelve a esta misma vista (semestre o parcial)
          state={{ from: location.pathname + location.search }}
          onFocus={loadPdfViewer}
          aria-label={fullName}
          className="font-display text-subheading font-semibold text-ink underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {title}
        </Link>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {exam.pdfPath && <VersionBadge>Enunciado</VersionBadge>}
          {exam.solutionPdfPath && <VersionBadge highlight>Con solución</VersionBadge>}
        </div>
      </div>

      <div className="flex items-center gap-5 text-small font-semibold">
        <span aria-hidden="true" className="hidden text-accent sm:inline">
          Ver examen →
        </span>
        <a
          // Por encima del enlace que cubre la fila, para que se pueda tocar por separado
          className="relative z-10 text-neutral-600 hover:text-ink hover:underline"
          href={getPdfDownloadUrl(exam, { solution: onlySolution })}
          download={getPdfFileName(exam, { solution: onlySolution })}
          aria-label={`Descargar ${fullName}${onlySolution ? ', versión con solución' : ''}, en PDF`}
        >
          {onlySolution ? 'Descargar (con solución)' : 'Descargar'}
          <span aria-hidden="true"> ↓</span>
        </a>
      </div>
    </li>
  );
}
