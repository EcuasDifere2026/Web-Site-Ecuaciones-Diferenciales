import { useEffect } from 'react';

const SITE = 'Estudiando ED';
const DEFAULT_TITLE = `${SITE} · Ecuaciones Diferenciales TEC`;

// Título de la pestaña: con varios exámenes abiertos, o en el historial, cada uno se distingue.
// Sin título propio (o mientras carga) queda el del sitio.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : DEFAULT_TITLE;
  }, [title]);
}
