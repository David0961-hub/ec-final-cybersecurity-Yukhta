import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import TagFilter from '../components/TagFilter';
import { DIRECTION, COURSES, SKILLS, CAREER, FACTS } from '../data/programData';
import { pluralRu } from '../lib/format';

const ALL = 'all';

const normalize = (value) => value.trim().toLowerCase();

/**
 * Страница «О направлении и Учебный план» (/program).
 * Данные импортированы из src/data/programData.js и выводятся через .map().
 * Дополнительно: фильтр по курсам и поиск по дисциплинам и карьерным ролям.
 */
export default function ProgramPage() {
  const [course, setCourse] = useState(ALL);
  const [query, setQuery] = useState('');

  const courseOptions = useMemo(
    () => [
      { value: ALL, label: 'Все курсы', count: COURSES.length },
      ...COURSES.map((item) => ({
        value: item.id,
        label: item.year,
        count: item.subjects.length,
      })),
    ],
    [],
  );

  // Курсы: дисциплины внутри карточки тоже фильтруются по запросу.
  const visibleCourses = useMemo(() => {
    const needle = normalize(query);
    return COURSES.filter((item) => course === ALL || item.id === course)
      .map((item) => ({
        ...item,
        subjects:
          needle === ''
            ? item.subjects
            : item.subjects.filter((subject) => normalize(subject.name).includes(needle)),
      }))
      .filter((item) => item.subjects.length > 0);
  }, [course, query]);

  // Карьера: поиск по названию роли.
  const visibleCareer = useMemo(() => {
    const needle = normalize(query);
    if (needle === '') return CAREER;
    return CAREER.filter((item) => normalize(item.role).includes(needle));
  }, [query]);

  const subjectCount = visibleCourses.reduce((total, item) => total + item.subjects.length, 0);
  const careerCount = visibleCareer.length;
  const foundCount = subjectCount + careerCount;

  const hasFilters = course !== ALL || normalize(query) !== '';
  const nothingFound = hasFilters && foundCount === 0;

  const reset = () => {
    setCourse(ALL);
    setQuery('');
  };

  return (
    <div className="container">
      <PageHeader
        eyebrow="Направление подготовки"
        title="О направлении и учебный план"
        description={`${DIRECTION.code} «${DIRECTION.title}» — ${DIRECTION.profile}. ${DIRECTION.duration}, ${DIRECTION.degree}.`}
      />

      <section className="section" aria-labelledby="direction-title">
        <h2 id="direction-title" className="section__title">
          О направлении
        </h2>
        <article className="card program__intro">
          <p>{DIRECTION.summary}</p>
          <ul className="program__facts">
            {FACTS.map((fact) => (
              <li key={fact.label} className="program__fact">
                <span className="program__fact-value">{fact.value}</span>
                <span className="program__fact-label">{fact.label}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section" aria-labelledby="curriculum-title">
        <div className="section__head">
          <h2 id="curriculum-title" className="section__title">
            Учебный план по курсам
          </h2>
          <Link className="link-arrow" to="/knowledge-base">
            База знаний по темам →
          </Link>
        </div>

        <section className="card filters" aria-label="Фильтры учебного плана">
          <div className="search">
            <label className="sr-only" htmlFor="program-search">
              Поиск по дисциплинам и карьерным ролям
            </label>
            <input
              id="program-search"
              className="input search__field"
              type="search"
              value={query}
              placeholder="Поиск: криптография, пентест, аналитик SOC…"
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
            label="Курс"
            options={courseOptions}
            value={course}
            onChange={setCourse}
          />

          <div className="filters__status">
            <p className="filters__count" role="status">
              {nothingFound
                ? 'Ничего не найдено'
                : `Найдено: ${subjectCount} ${pluralRu(subjectCount, [
                    'дисциплина',
                    'дисциплины',
                    'дисциплин',
                  ])} · ${careerCount} ${pluralRu(careerCount, [
                    'карьерная роль',
                    'карьерные роли',
                    'карьерных ролей',
                  ])}`}
            </p>
            {hasFilters && (
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Сбросить фильтры
              </button>
            )}
          </div>
        </section>

        {visibleCourses.length > 0 ? (
          <div className="program__courses">
            {visibleCourses.map((courseItem) => (
              <article key={courseItem.id} className="card course">
                <div className="course__head">
                  <span className="course__year">{courseItem.year}</span>
                  <h3 className="course__title">{courseItem.title}</h3>
                </div>
                <p className="course__focus">{courseItem.focus}</p>
                <ul className="course__subjects">
                  {courseItem.subjects.map((subject) => (
                    <li key={subject.name} className="course__subject">
                      <span className="course__subject-name">{subject.name}</span>
                      <span className="course__subject-hours">{subject.hours} ч</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state__icon" aria-hidden="true">
              📚
            </p>
            <h3 className="empty-state__title">Дисциплин не найдено</h3>
            <p>Попробуйте другой запрос (например, «сеть», «криптография») или смените курс.</p>
            <button type="button" className="btn btn--primary" onClick={reset}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      <section className="section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="section__title">
          Навыки выпускника
        </h2>
        <div className="grid">
          {SKILLS.map((skill) => (
            <article key={skill.id} className="card skill">
              <span className="skill__icon" aria-hidden="true">
                {skill.icon}
              </span>
              <h3 className="card__title">{skill.title}</h3>
              <ul className="skill__list">
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="career-title">
        <h2 id="career-title" className="section__title">
          Карьера после выпуска
        </h2>
        {visibleCareer.length > 0 ? (
          <div className="grid grid--two">
            {visibleCareer.map((position) => (
              <article key={position.id} className="card career">
                <div className="career__head">
                  <h3 className="card__title career__role">{position.role}</h3>
                  <span className="tag">{position.stage}</span>
                </div>
                <p className="career__salary">{position.salary}</p>
                <p className="career__demand">{position.demand}</p>
                <p className="career__tasks">{position.tasks}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state__icon" aria-hidden="true">
              🧭
            </p>
            <h3 className="empty-state__title">Карьерных ролей не найдено</h3>
            <p>По запросу «{query}» нет совпадений — сбросьте фильтр, чтобы увидеть все роли.</p>
            <button type="button" className="btn btn--primary" onClick={reset}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      <section className="cta card" aria-labelledby="program-cta-title">
        <h2 id="program-cta-title" className="card__title">
          Посмотрите, чем вы будете заниматься уже на 2 курсе
        </h2>
        <p>Разберите типовые угрозы и проверьте пароли в практических модулях платформы.</p>
        <div className="cta__actions">
          <Link className="btn btn--primary" to="/knowledge-base">
            🛡️ База знаний
          </Link>
          <Link className="btn btn--outline" to="/password-analyzer">
            🔐 Анализатор паролей
          </Link>
        </div>
      </section>
    </div>
  );
}
