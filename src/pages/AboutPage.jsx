import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const GOALS = [
  {
    title: 'Цель',
    text: 'Дать практическое понимание современных угроз и навык оценки средств защиты — на работающем инструменте, а не на схемах из конспекта.',
  },
  {
    title: 'Задачи',
    text: 'Реализовать анализатор паролей с расчётом энтропии и времени подбора, каталог уязвимостей с поиском и фильтрацией, а также единый визуальный стиль платформы.',
  },
  {
    title: 'Аудитория',
    text: 'Студенты направления «Кибербезопасность», преподаватели и все, кто хочет проверить свои пароли и разобраться с базовыми типами атак.',
  },
];

const CRITERIA = [
  'Навигация без перезагрузки страницы (SPA, React Router), активное выделение текущего раздела.',
  'Адаптивная вёрстка: бургер-меню для мобильных экранов, отсутствие горизонтального скролла.',
  'Аналитическая логика вынесена в чистые модули `src/lib` и переиспользуется разными компонентами.',
  'Поиск и фильтрация по уязвимостям работают в реальном времени с учётом категории и уровня риска.',
  'Единая тёмная тема, плавные переходы, доступность с клавиатуры (ARIA, видимый фокус, Escape).',
  'Динамический маршрут /knowledge-base/:id открывает полный разбор угрозы со сценарием атаки и мерами защиты.',
  'Страница «FAQ и Контакты»: аккордеон с раскрытием по клику и форма с валидацией пустых полей, email и телефона.',
  'Учебный план и данные FAQ/квиза вынесены в отдельные файлы src/data и отрисовываются через .map().',
];

const STACK = [
  { name: 'React 19', role: 'Компонентный UI, хуки состояния и мемоизация' },
  { name: 'Vite 8', role: 'Сборка и горячая перезагрузка в разработке' },
  { name: 'React Router 7', role: 'Клиентская маршрутизация без перезагрузки' },
  { name: 'CSS3', role: 'Тёмная тема на CSS-переменных, Grid/Flexbox, адаптив' },
  { name: 'Web Crypto API', role: 'Криптостойкая генерация паролей в браузере' },
];

const SOURCES = [
  'OWASP Top 10 — классификация критических рисков веб-приложений',
  'CWE (MITRE) — идентификаторы слабостей проектирования и реализации',
  'NIST SP 800-63B — рекомендации по длине и управлению паролями',
  'OWASP Cheat Sheet Series — практические меры защиты',
];

export default function AboutPage() {
  return (
    <div className="container container--narrow">
      <PageHeader
        eyebrow="О проекте"
        title="CyberSec Lab — интерактивная платформа по кибербезопасности"
        description="Учебный проект по теме «Кибербезопасность»: два работающих инструмента — анализатор паролей и база знаний об уязвимостях. Всё, что написано ниже, реализовано и проверяется в браузере."
      />

      <section className="section" aria-labelledby="goals-title">
        <h2 id="goals-title" className="section__title">
          Постановка
        </h2>
        <div className="grid">
          {GOALS.map((item) => (
            <article key={item.title} className="card">
              <h3 className="card__title">{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="criteria-title">
        <h2 id="criteria-title" className="section__title">
          Что реализовано
        </h2>
        <ul className="checklist">
          {CRITERIA.map((item) => (
            <li key={item} className="checklist__item">
              <span aria-hidden="true">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="stack-title">
        <h2 id="stack-title" className="section__title">
          Технологии
        </h2>
        <div className="stack">
          {STACK.map((item) => (
            <div key={item.name} className="stack__item">
              <p className="stack__name">{item.name}</p>
              <p className="stack__role">{item.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="sources-title">
        <h2 id="sources-title" className="section__title">
          Источники данных
        </h2>
        <ul className="plain-list">
          {SOURCES.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </section>

      <section className="cta card" aria-labelledby="cta-title">
        <h2 id="cta-title" className="card__title">
          Готовы проверить свои пароли?
        </h2>
        <p>Откройте анализатор — проверка проходит локально, данные не покидают браузер.</p>
        <div className="cta__actions">
          <Link className="btn btn--primary" to="/password-analyzer">
            🔐 Анализатор паролей
          </Link>
          <Link className="btn btn--outline" to="/knowledge-base">
            🛡️ Каталог уязвимостей
          </Link>
        </div>
      </section>
    </div>
  );
}
