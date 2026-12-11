import { Link } from 'react-router-dom';
import { vulnerabilities, SEVERITY_BY_KEY } from '../data/vulnerabilitiesData';

const FEATURES = [
  {
    to: '/password-analyzer',
    icon: '🔐',
    title: 'Анализатор паролей',
    text: 'Проверка в реальном времени: длина, регистры, цифры, спецсимволы, энтропия, время подбора и конкретные рекомендации.',
    cta: 'Проверить пароль',
  },
  {
    to: '/knowledge-base',
    icon: '🛡️',
    title: 'База знаний и уязвимости',
    text: 'Каталог угроз по категориям с уровнем риска, CWE-идентификатором и мерами защиты. Живой поиск и фильтры.',
    cta: 'Открыть каталог',
  },
  {
    to: '/program',
    icon: '🎓',
    title: 'О направлении и учебный план',
    text: 'Курсы 1–3, дисциплины по семестрам, навыки выпускника и карьерные траектории — всё вынесено в отдельный файл данных.',
    cta: 'Открыть план',
  },
  {
    to: '/contacts',
    icon: '💬',
    title: 'FAQ и контакты',
    text: 'Аккордеон с ответами на частые вопросы и форма обратной связи с валидацией полей.',
    cta: 'Задать вопрос',
  },
  {
    to: '/about',
    icon: '📋',
    title: 'О проекте',
    text: 'Цели, задачи, академические критерии, источники данных и инструкция по использованию модулей.',
    cta: 'Узнать больше',
  },
];

const HYGIENE_RULES = [
  'Длинные парольные фразы вместо коротких «сложных» паролей.',
  'Двухфакторная аутентификация на всех важных аккаунтах.',
  'Уникальный пароль для каждого сервиса — помогает менеджер паролей.',
  'Обновления ПО в течение суток после выхода критических патчей.',
  'Проверка ссылок и отправителя до ввода любых данных.',
];

const TOP_THREATS = vulnerabilities
  .filter((item) => item.severity === 'critical' || item.severity === 'high')
  .slice(0, 4);

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero">
        <p className="eyebrow">Учебный проект · Кибербезопасность</p>
        <h1 className="hero__title">
          Понимай угрозы. <span className="hero__accent">Создавай защиту.</span>
        </h1>
        <p className="hero__text">
          Интерактивная платформа по основам кибербезопасности: реальный анализатор надёжности
          паролей и база знаний об уязвимостях, которые чаще всего эксплуатируются в продакшене.
        </p>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/password-analyzer">
            🔐 Проверить пароль
          </Link>
          <Link className="btn btn--outline" to="/knowledge-base">
            🛡️ Каталог уязвимостей
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <h2 id="features-title" className="section__title">
          Разделы платформы
        </h2>
        <div className="grid">
          {FEATURES.map((feature) => (
            <article key={feature.to} className="card feature">
              <span className="feature__icon" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="feature__title">{feature.title}</h3>
              <p className="feature__text">{feature.text}</p>
              <Link className="link-arrow" to={feature.to}>
                {feature.cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="threats-title">
        <div className="section__head">
          <h2 id="threats-title" className="section__title">
            Самые опасные угрозы
          </h2>
          <Link className="link-arrow" to="/knowledge-base">
            Все уязвимости →
          </Link>
        </div>
        <ul className="threat-list">
          {TOP_THREATS.map((item) => (
            <li key={item.id} className="threat" data-severity={item.severity}>
              <span className={`badge badge--${item.severity}`}>
                {SEVERITY_BY_KEY[item.severity].label}
              </span>
              <div className="threat__body">
                <p className="threat__title">{item.title}</p>
                <p className="threat__text">{item.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="rules-title">
        <h2 id="rules-title" className="section__title">
          Пять правил цифровой гигиены
        </h2>
        <ol className="rules">
          {HYGIENE_RULES.map((rule) => (
            <li key={rule} className="rules__item">
              {rule}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
