import StrengthMeter from './StrengthMeter';
import CriteriaList from './CriteriaList';

const STATS = [
  { key: 'length', label: 'Длина' },
  { key: 'entropy', label: 'Энтропия' },
  { key: 'pool', label: 'Алфавит' },
  { key: 'offline', label: 'Офлайн-перебор' },
  { key: 'online', label: 'Онлайн-перебор' },
];

/** Итоговый отчёт по паролю: метрика + чек-лист + рекомендации. */
export default function PasswordReport({ result }) {
  const values = {
    length: `${result.length} симв.`,
    entropy: `${result.entropy} бит`,
    pool: `${result.pool} символов`,
    offline: result.crackTime.offline,
    online: result.crackTime.online,
  };

  return (
    <div className="report">
      <StrengthMeter
        score={result.score}
        level={result.level}
        levelLabel={result.levelLabel}
      />

      <dl className="stats">
        {STATS.map((stat) => (
          <div key={stat.key} className="stats__item">
            <dt className="stats__label">{stat.label}</dt>
            <dd className="stats__value" data-level={result.level}>
              {values[stat.key]}
            </dd>
          </div>
        ))}
      </dl>

      <div className="report__grid">
        <section className="report__section">
          <h3 className="report__title">Требования</h3>
          <CriteriaList criteria={result.criteria} />
        </section>

        <section className="report__section">
          <h3 className="report__title">Как усилить</h3>
          <ol className="tips">
            {result.suggestions.map((tip) => (
              <li key={tip} className="tips__item">
                {tip}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {result.patterns.length > 0 && (
        <p className="report__warning" role="status">
          ⚠ Обнаружены предсказуемые элементы: {result.patterns.join('; ')}.
        </p>
      )}
    </div>
  );
}
