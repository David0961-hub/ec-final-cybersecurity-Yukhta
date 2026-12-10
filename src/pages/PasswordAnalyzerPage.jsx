import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import PasswordInput from '../components/PasswordInput';
import PasswordReport from '../components/PasswordReport';
import { analyzePassword } from '../lib/passwordAnalyzer';
import { generatePassword } from '../lib/passwordGenerator';

const EXAMPLES = [
  { value: 'qwerty123', label: 'Слабый' },
  { value: 'Summer2026!', label: 'Средний' },
  { value: 'Тёмный_Лес-7!Кофе', label: 'Надёжный' },
];

export default function PasswordAnalyzerPage() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(20);

  // Мемоизация: пересчёт только при изменении пароля.
  const result = useMemo(() => analyzePassword(password), [password]);

  return (
    <div className="container container--narrow">
      <PageHeader
        eyebrow="Интерактивный модуль"
        title="Анализатор надёжности пароля"
        description="Проверка выполняется локально в браузере: пароль никуда не отправляется. Оценка учитывает длина, набор символов, словарные слова, последовательности и считает энтропию с примерным временем подбора."
      />

      <section className="card analyzer" aria-labelledby="analyzer-title">
        <h2 id="analyzer-title" className="card__title">
          Проверка в реальном времени
        </h2>

        <PasswordInput
          value={password}
          onChange={setPassword}
          autoFocus
          placeholder="Введите пароль — результат обновится мгновенно"
        />

        <div className="analyzer__toolbar">
          <div className="analyzer__generator">
            <label className="field-label" htmlFor="generator-length">
              Длина генератора: <strong>{length}</strong>
            </label>
            <input
              id="generator-length"
              className="range"
              type="range"
              min={8}
              max={32}
              step={1}
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
            />
          </div>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => setPassword(generatePassword(length))}
          >
            ⚡ Сгенерировать надёжный пароль
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setPassword('')}
            disabled={!password}
          >
            Очистить
          </button>
        </div>

        <div className="analyzer__examples">
          <span className="field-label">Примеры:</span>
          {EXAMPLES.map((example) => (
            <button
              key={example.value}
              type="button"
              className="chip"
              onClick={() => setPassword(example.value)}
            >
              {example.value}
            </button>
          ))}
        </div>

        {result.isEmpty ? (
          <div className="analyzer__empty" role="status">
            <p className="analyzer__empty-title">Пока пусто</p>
            <p>
              Введите пароль выше или соберите один из примеров — здесь появятся оценка,
              энтропия, время подбора и рекомендации.
            </p>
          </div>
        ) : (
          <PasswordReport result={result} />
        )}
      </section>

      <section className="section" aria-labelledby="how-title">
        <h2 id="how-title" className="section__title">
          Как считается оценка
        </h2>
        <div className="grid grid--two">
          <article className="card">
            <h3 className="card__title">Энтропия</h3>
            <p>
              Биты энтропии считаются по формуле <code>H = L × log₂(P)</code>, где L — длина, P —
              размер реально использованного алфавита. Стандарт NIST SP 800-63B рекомендует
              от 64 бит для пользовательских паролей.
            </p>
          </article>
          <article className="card">
            <h3 className="card__title">Время подбора</h3>
            <p>
              Офлайн-сценарий — 10¹⁰ попыток в секунду (перехваченные хеши на GPU), онлайн —
              100 попыток в секунду (с контролем частоты на сервере). Значения приведены
              как ориентир, а не как гарантия.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
