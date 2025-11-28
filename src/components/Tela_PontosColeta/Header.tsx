import { BellIcon } from 'lucide-react';
import './Header.css';

export function Header() {
  return (
    <header className="header-container">
      <div className="header-content">
        <h1 className="header-title">Sistema de Gestão Amor Em Mechas</h1>

        <div className="header-actions">
          <button className="notification-btn">
            <BellIcon size={20} />
          </button>

          <div className="profile-container">
            <div className="profile-avatar">A</div>
            <span className="profile-name">Administrador</span>
          </div>
        </div>
      </div>
    </header>
  );
}
