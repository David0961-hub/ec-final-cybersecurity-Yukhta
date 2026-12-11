import PageHeader from '../components/PageHeader';
import FaqAccordion from '../components/FaqAccordion';
import ContactForm from '../components/ContactForm';
import { FAQ_ITEMS, CONTACTS } from '../data/faqData';

/**
 * Страница «FAQ и Контакты» (/contacts):
 * интерактивный аккордеон с ответами и форма обратной связи с валидацией.
 */
export default function ContactsPage() {
  return (
    <div className="container container--narrow">
      <PageHeader
        eyebrow="Помощь и связь"
        title="FAQ и контакты"
        description="Ответы на частые вопросы о запуске, приватности и устройстве проекта — плюс форма обратной связи с проверкой полей."
      />

      <section className="section" aria-labelledby="faq-title">
        <h2 id="faq-title" className="section__title">
          Частые вопросы
        </h2>
        <FaqAccordion items={FAQ_ITEMS} />
      </section>

      <section className="section" aria-labelledby="contacts-title">
        <h2 id="contacts-title" className="section__title">
          Контакты
        </h2>
        <div className="grid">
          {CONTACTS.map((contact) => (
            <article key={contact.id} className="card contact-card">
              <span className="contact-card__icon" aria-hidden="true">
                {contact.icon}
              </span>
              <h3 className="card__title">{contact.label}</h3>
              <p className="contact-card__value">{contact.value}</p>
              <p className="contact-card__hint">{contact.hint}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="form-title">
        <h2 id="form-title" className="section__title">
          Обратная связь
        </h2>
        <div className="card">
          <p className="form__intro">
            Нашли ошибку или хотите предложить улучшение? Заполните форму — поля проверяются на
            месте: пустые значения, корректный формат email и телефона.
          </p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
