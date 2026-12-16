import { useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-zА-Яа-яЁё]{2,}$/;
const PHONE_PATTERN = /^(\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/;

const INITIAL_VALUES = { name: '', email: '', phone: '', message: '' };

/** Проверка всех полей: пустые значения и корректность формата email/телефона. */
function validate(values) {
  const errors = {};
  const name = values.name.trim();

  if (!name) errors.name = 'Укажите имя — без него непонятно, кому отвечать.';
  else if (name.length < 2) errors.name = 'Имя должно содержать минимум 2 символа.';

  if (!values.email.trim()) errors.email = 'Укажите email — на него придёт ответ.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Некорректный формат email. Пример: student@example.com.';

  if (!values.phone.trim()) errors.phone = 'Укажите телефон для связи.';
  else if (!PHONE_PATTERN.test(values.phone.trim()))
    errors.phone = 'Телефон в формате +7 (999) 123-45-67 или 8 (999) 123-45-67.';

  const message = values.message.trim();
  if (!message) errors.message = 'Напишите сообщение — это обязательное поле.';
  else if (message.length < 10)
    errors.message = `Сообщение слишком короткое: ${message.length} из 10 символов.`;

  return errors;
}

/**
 * Форма обратной связи с валидацией: понятные ошибки под полями,
 * сохранение последнего обращения в localStorage и сообщение об отправке.
 */
export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Ошибка снимается, как только пользователь начал исправлять поле.
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (sent) setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSent(false);
      // Переводим фокус на первое невалидное поле.
      const firstInvalid = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // Сохраняем обращение локально (демо-форма без бэкенда) и подтверждаем отправку.
    try {
      const previous = JSON.parse(localStorage.getItem('cyberseclab:contacts') ?? '[]');
      localStorage.setItem(
        'cyberseclab:contacts',
        JSON.stringify([...previous, { ...values, createdAt: new Date().toISOString() }]),
      );
    } catch {
      // Недоступное хранилище не должно ломать отправку — сообщение показываем в любом случае.
    }

    setErrors({});
    setSent(true);
    setValues(INITIAL_VALUES);
  };

  const reset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSent(false);
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form className="form" noValidate onSubmit={handleSubmit}>
      {sent && (
        <div className="form__success" role="status">
          <strong>✅ Сообщение принято.</strong>
          <p>
            Спасибо! Форма работает без сервера: сообщение проверено и сохранено в этом браузере,
            наружу данные не отправлялись.
          </p>
          <button type="button" className="btn btn--ghost" onClick={reset}>
            Написать ещё раз
          </button>
        </div>
      )}

      <div className="form__row">
        <div className="form__field">
          <label className="form__label" htmlFor="contact-name">
            Имя <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps('name')}
            className={`input${errors.name ? ' input--error' : ''}`}
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
          />
          {errors.name && (
            <p className="form__error" id="contact-name-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="contact-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps('email')}
            className={`input${errors.email ? ' input--error' : ''}`}
            type="email"
            autoComplete="email"
            placeholder="student@example.com"
          />
          {errors.email && (
            <p className="form__error" id="contact-email-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="contact-phone">
          Телефон <span aria-hidden="true">*</span>
        </label>
        <input
          {...fieldProps('phone')}
          className={`input${errors.phone ? ' input--error' : ''}`}
          type="tel"
          autoComplete="tel"
          placeholder="+7 (999) 123-45-67"
        />
        {errors.phone && (
          <p className="form__error" id="contact-phone-error" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="contact-message">
          Сообщение <span aria-hidden="true">*</span>
        </label>
        <textarea
          {...fieldProps('message')}
          className={`input form__textarea${errors.message ? ' input--error' : ''}`}
          rows={5}
          placeholder="Опишите вопрос или предложение (минимум 10 символов)"
        />
        {errors.message && (
          <p className="form__error" id="contact-message-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary">
          📨 Отправить сообщение
        </button>
        <button type="button" className="btn btn--ghost" onClick={reset}>
          Очистить
        </button>
        <p className="form__hint">Поля со звёздочкой обязательны. Данные не покидают браузер.</p>
      </div>
    </form>
  );
}
