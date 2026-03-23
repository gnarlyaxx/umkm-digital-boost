import { Bell, Menu } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onToggleSidebar }) {
  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar__left">
        <button className="navbar__toggle" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Menu size={20} />
        </button>
        <div className="navbar__logo">
          DigitalBoost<span>UMKM</span>
        </div>
      </div>
      <div className="navbar__right">
        <button className="navbar__notification" aria-label="Notifications">
          <Bell size={20} />
          <span className="navbar__notification-badge" />
        </button>
        <div className="navbar__avatar">AD</div>
      </div>
    </nav>
  );
}
