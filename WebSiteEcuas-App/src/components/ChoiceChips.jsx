// Grupo de botones de una sola elección (semestre, parcial, vista). Con count muestra cuántos
// exámenes hay detrás de cada opción y atenúa las vacías. En el celular, si no caben, se
// desplazan de lado en vez de ocupar varias filas.
export default function ChoiceChips({ label, options, selected, onSelect }) {
  return (
    <div role="group" aria-label={label} className="-mx-gutter overflow-x-auto px-gutter pb-1 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-1 rounded-control bg-neutral-100 p-1 sm:w-auto sm:flex-wrap">
        {options.map(option => {
          const isSelected = option.value === selected;
          const isEmpty = option.count === 0;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
              aria-pressed={isSelected}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-control px-4 py-2 text-small font-semibold transition-colors duration-150 ${
                isSelected
                  ? 'bg-accent text-white'
                  : isEmpty
                    ? 'text-neutral-400 hover:text-neutral-600'
                    : 'text-neutral-600 hover:text-ink'
              }`}
            >
              {option.label}
              {option.count !== undefined && (
                <span
                  className={`rounded-pill px-1.5 font-sans tabular-nums text-caption ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white text-neutral-500'
                  }`}
                >
                  {option.count}
                  <span className="sr-only">{option.count === 1 ? ' examen' : ' exámenes'}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
