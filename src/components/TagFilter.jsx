/** Группа фильтров-чипов (переключатели). */
export default function TagFilter({ label, options, value, onChange }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      <span className="filter__label">{label}</span>
      <div className="filter__list">
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              className={`chip${isActive ? ' chip--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onChange(option.value)}
            >
              {option.label}
              {typeof option.count === 'number' && (
                <span className="chip__count">{option.count}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
