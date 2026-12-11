import { useState } from 'react';

/**
 * Интерактивный FAQ-аккордеон: вопрос раскрывается по клику,
 * панель подключена через aria-expanded / aria-controls для скринридеров.
 */
export default function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="faq">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-button-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className={`faq__item${isOpen ? ' faq__item--open' : ''}`}>
            <h3 className="faq__heading">
              <button
                type="button"
                id={buttonId}
                className="faq__question"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                <span className="faq__icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div className="faq__panel" id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="faq__answer">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
