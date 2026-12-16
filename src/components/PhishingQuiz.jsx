import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';

/**
 * Мини-квиз «Найди фишинговое письмо»: 4 вопроса с проверкой ответа
 * и объяснением признаков атаки после выбора варианта.
 */
export default function PhishingQuiz() {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.filter((question) => answers[question.id] === question.answer).length;
  const finished = answeredCount === QUIZ_QUESTIONS.length;

  const pickAnswer = (questionId, key) => {
    // Ответ на вопрос можно дать только один раз — объяснение закрепляется.
    if (answers[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
  };

  const restart = () => setAnswers({});

  return (
    <div className="quiz">
      <div className="quiz__status" role="status">
        <span className="quiz__progress">
          Отвечено: {answeredCount} из {QUIZ_QUESTIONS.length}
        </span>
        <span className="quiz__score">
          Верных ответов: <strong>{score}</strong> / {QUIZ_QUESTIONS.length}
        </span>
        {answeredCount > 0 && (
          <button type="button" className="btn btn--ghost" onClick={restart}>
            Начать заново
          </button>
        )}
      </div>

      {QUIZ_QUESTIONS.map((question, index) => {
        const chosen = answers[question.id];
        const isAnswered = Boolean(chosen);
        const isCorrect = chosen === question.answer;

        return (
          <article key={question.id} className="card quiz__card">
            <p className="quiz__letter-label">
              Вопрос {index + 1} из {QUIZ_QUESTIONS.length}
            </p>

            <div className="quiz__letter">
              <p className="quiz__letter-row">
                <span>От:</span> <span className="quiz__letter-value">{question.letter.from}</span>
              </p>
              <p className="quiz__letter-row">
                <span>Тема:</span>{' '}
                <span className="quiz__letter-value">{question.letter.subject}</span>
              </p>
              <p className="quiz__letter-body">{question.letter.body}</p>
            </div>

            <h3 className="quiz__question">{question.question}</h3>

            <div className="quiz__options" role="group" aria-label={question.question}>
              {question.options.map((option) => {
                const isChosen = chosen === option.key;
                const state = !isAnswered
                  ? ''
                  : option.key === question.answer
                    ? ' quiz__option--correct'
                    : isChosen
                      ? ' quiz__option--wrong'
                      : ' quiz__option--muted';

                return (
                  <button
                    key={option.key}
                    type="button"
                    className={`quiz__option${state}`}
                    aria-pressed={isChosen}
                    disabled={isAnswered}
                    onClick={() => pickAnswer(question.id, option.key)}
                  >
                    <span className="quiz__option-key">{option.key.toUpperCase()}</span>
                    <span>{option.text}</span>
                    {isAnswered && option.key === question.answer && (
                      <span className="quiz__option-mark" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    {isAnswered && isChosen && !isCorrect && (
                      <span className="quiz__option-mark" aria-hidden="true">
                        ✕
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`quiz__explanation${isCorrect ? ' quiz__explanation--ok' : ' quiz__explanation--fail'}`}
                role="status"
              >
                <strong>{isCorrect ? 'Верно!' : 'Не совсем.'}</strong> {question.explanation}
              </div>
            )}
          </article>
        );
      })}

      {finished && (
        <div className={`card quiz__result${score === QUIZ_QUESTIONS.length ? ' quiz__result--perfect' : ''}`}>
          <h3 className="card__title">
            Итог: {score} из {QUIZ_QUESTIONS.length}
          </h3>
          <p>
            {score === QUIZ_QUESTIONS.length
              ? 'Отлично — вы нашли все четыре признака. Правило на будущее: проверяйте домен посимвольно, не включайте макросы в чужих файлах и срочные платежи подтверждайте по второму каналу.'
              : 'Не все признаки найдены. Откройте разбор угрозы A09 «Фишинг и социальная инженерия» в каталоге и повторите квиз.'}
          </p>
          <div className="quiz__result-actions">
            <button type="button" className="btn btn--outline" onClick={restart}>
              Пройти квиз заново
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
