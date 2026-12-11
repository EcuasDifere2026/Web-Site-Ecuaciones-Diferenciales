// Profesores de la cátedra que aparecen en los créditos; para agregar uno basta con sumarlo aquí
const professors = [
  { name: 'MSc. Norberto Gerardo Oviedo Ugalde', email: 'noviedo@itcr.ac.cr' },
];

const developer = {
  name: 'Andrey Gustavo Figueroa Calderón',
  linkedin: 'https://www.linkedin.com/in/andrey-figueroa/',
};

// A dónde llegan los reportes de errores en los exámenes
const REPORT_EMAIL = 'a.figueroa.1@estudiantec.cr';
// Año del aviso de derechos; se calcula al cargar el sitio, no en cada render
const COPYRIGHT_YEAR = new Date().getFullYear();

const reportHref = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent('Error en un examen · Estudiando ED')}`;

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

const outlineButton =
  'inline-flex items-center gap-2 rounded-control border border-white/25 px-4 py-2.5 text-small font-semibold text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/10 focus-visible:outline-white';

function ColumnTitle({ children }) {
  return (
    <h3 className="font-sans tabular-nums text-label font-medium uppercase text-neutral-300">{children}</h3>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-neutral-300 print:hidden">
      <div className="mx-auto max-w-page px-gutter pb-8 pt-section">
        {/* Reportar errores: arriba de todo, para que se encuentre sin buscarlo */}
        <div className="flex flex-col gap-4 rounded-panel border border-white/15 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-display text-subheading font-semibold text-white">
              ¿Encontraste un error en un examen?
            </p>
            <p className="mt-1 text-small text-neutral-300">
              Un PDF que no abre, una página que falta o un examen mal clasificado: escríbenos.
            </p>
          </div>
          <a href={reportHref} className={`${outlineButton} shrink-0 self-start sm:self-auto`}>
            <MailIcon />
            Escríbenos
            <span className="sr-only"> a {REPORT_EMAIL}</span>
          </a>
        </div>

        {/* Celular: una columna. Tablet: el sitio arriba y los créditos en tres columnas. PC: todo en una fila */}
        <div className="mt-section-sm grid gap-x-10 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <p className="font-display text-heading font-semibold text-white">Estudiando ED</p>
            <p className="mt-3 max-w-sm text-small text-neutral-300">
              Banco de exámenes anteriores de Ecuaciones Diferenciales del TEC, para ver en línea o
              descargar en PDF.
            </p>
          </div>

          <div>
            <ColumnTitle>Curso</ColumnTitle>
            <p className="mt-3 text-small font-medium text-white">Ecuaciones Diferenciales</p>
            <p className="text-small text-neutral-300">Instituto Tecnológico de Costa Rica</p>
          </div>

          <div>
            <ColumnTitle>{professors.length === 1 ? 'Profesor' : 'Profesores'}</ColumnTitle>
            <ul className="mt-3 space-y-3">
              {professors.map(professor => (
                <li key={professor.email}>
                  <p className="text-small font-medium text-white">{professor.name}</p>
                  <a
                    href={`mailto:${professor.email}`}
                    className="break-all text-small text-neutral-300 underline underline-offset-4 transition-colors duration-150 hover:text-white"
                  >
                    {professor.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>Desarrollado por</ColumnTitle>
            <p className="mt-3 text-small font-medium text-white">{developer.name}</p>
            <a
              href={developer.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`${outlineButton} mt-3`}
            >
              <LinkedInIcon />
              LinkedIn
              <span className="sr-only"> de {developer.name} (se abre en otra pestaña)</span>
            </a>
          </div>
        </div>

        <div className="mt-section-sm border-t border-white/15 pt-6 text-caption text-neutral-300">
          <p>© {COPYRIGHT_YEAR} Instituto Tecnológico de Costa Rica. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
