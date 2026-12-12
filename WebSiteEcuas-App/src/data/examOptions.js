// Opciones compartidas por los filtros del sitio y el formulario de administración
// El banco empieza en 2023 y llega hasta el año en curso, sin tener que tocar el código cada año
const FIRST_YEAR = 2023;
export const YEARS = Array.from(
  { length: Math.max(new Date().getFullYear() - FIRST_YEAR + 1, 1) },
  (_, index) => FIRST_YEAR + index
);

export const SEMESTERS = [
  { id: 'I', label: 'Semestre I' },
  { id: 'II', label: 'Semestre II' },
];

// El semestre I va de febrero a junio; de julio en adelante es el II
export const currentPeriod = () => {
  const now = new Date();
  return { year: now.getFullYear(), semester: now.getMonth() < 6 ? 'I' : 'II' };
};

// Posición de un periodo en el tiempo: sirve para ordenar y para buscar el periodo más cercano
export const periodOrder = ({ year, semester }) => year * 2 + (semester === 'II' ? 1 : 0);

export const periodLabel = ({ year, semester }) => `${year} · Semestre ${semester}`;

// Lista de exámenes de un periodo, con los filtros en la URL para poder volver a ella o compartirla
export const periodPath = (year, semester) =>
  `/exams?${new URLSearchParams({ anio: year, semestre: semester })}`;

// Un parcial en todos los periodos, p. ej. todos los Segundos Parciales
export const examNamePath = name => `/exams?${new URLSearchParams({ vista: 'parcial', parcial: name })}`;

export const EXAM_NAMES = [
  'Primer Parcial',
  'Segundo Parcial',
  'Tercer Parcial',
  'Examen de Reposición',
];

export const VARIANTS = ['Ordinario', 'Extraordinario'];

// El examen de reposición se hace una sola vez por semestre: no tiene tipo que elegir ni mostrar.
// Se guarda con este tipo fijo, así la regla de no repetir exámenes permite uno por semestre.
export const MAKEUP_EXAM = 'Examen de Reposición';
export const MAKEUP_VARIANT = 'Reposición';

export const hasVariant = name => name !== MAKEUP_EXAM;

// "Primer Parcial Ordinario", o solo "Examen de Reposición"
export const examLabel = exam => (hasVariant(exam.name) ? `${exam.name} ${exam.variant}` : exam.name);
