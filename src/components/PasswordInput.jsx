import { useId, useState } from 'react';

/** Поле ввода пароля с переключателем видимости. */
export default function PasswordInput({
  value,
  onChange,
  placeholder = 'Введите пароль для проверки…',
  autoFocus = false,
}) {
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <div className="password-input">
      <label className="sr-only" htmlFor={id}>
        Пароль
      </label>
      <input
        id={id}
        className="input password-input__field"
        type={visible ? 'text' : 'password'}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        spellCheck="false"
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        className="btn btn--ghost password-input__toggle"
        aria-pressed={visible}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? 'Скрыть' : 'Показать'}
      </button>
    </div>
  );
}
