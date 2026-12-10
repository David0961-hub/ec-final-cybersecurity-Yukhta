import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container">
      <div className="empty-state">
        <p className="empty-state__icon" aria-hidden="true">
          🕳️
        </p>
        <p className="eyebrow">Ошибка 404</p>
        <h1 className="empty-state__title">Страница не найдена</h1>
        <p>Возможно, адрес введён с опечаткой или раздел был перемещён.</p>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/">
            На главную
          </Link>
          <Link className="btn btn--outline" to="/knowledge-base">
            Каталог уязвимостей
          </Link>
        </div>
      </div>
    </div>
  );
}
