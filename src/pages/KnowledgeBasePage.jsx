import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import TagFilter from '../components/TagFilter';
import VulnerabilityCard from '../components/VulnerabilityCard';
import {
  vulnerabilities,
  CATEGORIES,
  SEVERITIES,
} from '../data/vulnerabilitiesData';
import { pluralRu } from '../lib/format';

const ALL = 'all';

const normalize = (value) => value.trim().toLowerCase();

export default function KnowledgeBasePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const [severity, setSeverity] = useState(ALL);

  const categoryOptions = useMemo(
    () => [
      { value: ALL, label: 'Все', count: vulnerabilities.length },
      ...CATEGORIES.map((name) => ({
        value: name,
        label: name,
        count: vulnerabilities.filter((item) => item.category === name).length,
      })),
    ],
    [],
  );

  const severityOptions = useMemo(
    () => [
      { value: ALL, label: 'Все', count: vulnerabilities.length },
      ...SEVERITIES.map((meta) => ({
        value: meta.key,
        label: meta.label,
        count: vulnerabilities.filter((item) => item.severity === meta.key).length,
      })),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query);
    return vulnerabilities.filter((item) => {
      const haystack = [
        item.id,
        item.title,
        item.category,
        item.cwe,
        item.summary,
        item.description,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();

      const matchesQuery = needle === '' || haystack.includes(needle);
      const matchesCategory = category === ALL || item.category === category;
      const matchesSeverity = severity === ALL || item.severity === severity;
      return matchesQuery && matchesCategory && matchesSeverity;
    });
  }, [query, category, severity]);

  const hasFilters = query !== '' || category !== ALL || severity !== ALL;

  const reset = () => {
    setQuery('');
    setCategory(ALL);
    setSeverity(ALL);
  };

  return (
    <div className="container">
      <PageHeader
        eyebrow="База знаний"
        title="Каталог уязвимостей и угроз"
        description="16 типовых угроз по категориям: от SQL-инъекций до фишинга. Ищите по названию, описанию, тегам или идентификатору CWE и фильтруйте по уровню риска."
      />

      <section className="card filters" aria-label="Поиск и фильтры">
        <div className="search">
          <label className="sr-only" htmlFor="threat-search">
            Поиск по каталогу
          </label>
          <input
            id="threat-search"
            className="input search__field"
            type="search"
            value={query}
            placeholder="Поиск: XSS, пароли, CWE-89, шифрование…"
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              className="btn btn--ghost search__clear"
              onClick={() => setQuery('')}
            >
              ✕
            </button>
          )}
        </div>

        <TagFilter
          label="Категория"
          options={categoryOptions}
          value={category}
          onChange={setCategory}
        />
        <TagFilter
          label="Уровень риска"
          options={severityOptions}
          value={severity}
          onChange={setSeverity}
        />

        <div className="filters__status">
          <p className="filters__count" role="status">
            {filtered.length === 0
              ? 'Ничего не найдено'
              : `Найдено: ${filtered.length} ${pluralRu(filtered.length, [
                  'уязвимость',
                  'уязвимости',
                  'уязвимостей',
                ])}`}
          </p>
          {hasFilters && (
            <button type="button" className="btn btn--ghost" onClick={reset}>
              Сбросить фильтры
            </button>
          )}
        </div>
      </section>

      {filtered.length > 0 ? (
        <div className="grid vuln-grid">
          {filtered.map((item) => (
            <VulnerabilityCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-state__icon" aria-hidden="true">
            🕵️
          </p>
          <h2 className="empty-state__title">Совпадений нет</h2>
          <p>
            Попробуйте другой запрос (например, «инъекция», «фишинг») или сбросьте фильтры.
          </p>
          <button type="button" className="btn btn--primary" onClick={reset}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
}
