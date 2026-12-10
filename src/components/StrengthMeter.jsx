/** Полоса надёжности: цвет и подпись привязаны к уровню через data-атрибут. */
export default function StrengthMeter({ score, level, levelLabel }) {
  return (
    <div className="meter" data-level={level}>
      <div className="meter__head">
        <span className="meter__label">
          Надёжность: <strong>{levelLabel}</strong>
        </span>
        <span className="meter__score">{score} / 100</span>
      </div>
      <div
        className="meter__track"
        role="progressbar"
        aria-label="Оценка надёжности пароля"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
      >
        <div className="meter__fill" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
