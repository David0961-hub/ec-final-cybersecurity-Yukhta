import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/password-analyzer', label: 'Анализатор паролей' },
  { to: '/knowledge-base', label: 'Уязвимости' },
  { to: '/program', label: 'Учебный план' },
  { to: '/contacts', label: 'FAQ и контакты' },
  { to: '/about', label: 'О проекте' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Закрываем бургер-меню при смене маршрута (корректировка состояния во время рендера).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Закрытие меню по Escape — доступность с клавиатуры.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="logo" aria-label="CyberSec Lab — на главную">
          <span className="logo__mark" aria-hidden="true">◈</span>
          <span className="logo__text">
            CyberSec <span className="logo__accent">Lab</span>
          </span>
        </NavLink>

        <button
          type="button"
          className={`burger${menuOpen ? ' burger--open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="burger__line" />
          <span className="burger__line" />
          <span className="burger__line" />
        </button>

        <nav
          id="primary-navigation"
          className={`nav${menuOpen ? ' nav--open' : ''}`}
          aria-label="Основная навигация"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
