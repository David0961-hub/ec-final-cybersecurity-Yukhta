/** Чек-лист требований к паролю: пройденные и непройденные пункты. */
export default function CriteriaList({ criteria }) {
  return (
    <ul className="criteria">
      {criteria.map((item) => (
        <li
          key={item.id}
          className={`criteria__item${item.passed ? ' criteria__item--passed' : ''}`}
        >
          <span className="criteria__icon" aria-hidden="true">
            {item.passed ? '✓' : '✕'}
          </span>
          <span>{item.label}</span>
          <span className="sr-only">{item.passed ? ' — выполнено' : ' — не выполнено'}</span>
        </li>
      ))}
    </ul>
  );
}
