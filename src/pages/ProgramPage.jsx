import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { DIRECTION, COURSES, SKILLS, CAREER, FACTS } from '../data/programData';

/**
 * Страница «О направлении и Учебный план» (/program).
 * Все данные импортированы из src/data/programData.js и выводятся через .map().
 */
export default function ProgramPage() {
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

        <div className="program__courses">
          {COURSES.map((course) => (
            <article key={course.id} className="card course">
              <div className="course__head">
                <span className="course__year">{course.year}</span>
                <h3 className="course__title">{course.title}</h3>
              </div>
              <p className="course__focus">{course.focus}</p>
              <ul className="course__subjects">
                {course.subjects.map((subject) => (
                  <li key={subject.name} className="course__subject">
                    <span className="course__subject-name">{subject.name}</span>
                    <span className="course__subject-hours">{subject.hours} ч</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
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
        <div className="grid grid--two">
          {CAREER.map((position) => (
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
