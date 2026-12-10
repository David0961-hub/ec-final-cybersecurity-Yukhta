/** Единый шапочный блок страницы: надзаголовок, заголовок, описание, действия. */
export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-header__title">{title}</h1>
      {description && <p className="page-header__description">{description}</p>}
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
