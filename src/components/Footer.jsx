import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">
          <span aria-hidden="true">◈</span> CyberSec Lab
        </p>
        <p className="footer__note">
          Учебный проект по кибербезопасности · Данные по уязвимостям основаны на OWASP Top 10 и CWE
        </p>
        <p className="footer__copy">© 2026 · <Link to="/about">О проекте</Link></p>
      </div>
    </footer>
  );
}
