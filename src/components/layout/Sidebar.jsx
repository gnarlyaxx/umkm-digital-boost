import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, Palette, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/credit-scoring', label: 'Credit Scoring', icon: ShieldCheck },
  { to: '/marketplace', label: 'Marketplace', icon: Palette },
  { to: '/gig-economy', label: 'Gig Economy', icon: Briefcase },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onCloseMobile }) {
  const classes = [
    'sidebar',
    collapsed ? 'sidebar--collapsed' : '',
    mobileOpen ? 'sidebar--open' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      {mobileOpen && <div className="sidebar__overlay" onClick={onCloseMobile} />}
      <aside className={classes} id="main-sidebar">
        <nav className="sidebar__nav">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              onClick={onCloseMobile}
            >
              <span className="sidebar__link-icon">
                <item.icon size={20} />
              </span>
              <span className="sidebar__link-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="sidebar__collapse-btn" onClick={onToggle} aria-label="Toggle sidebar">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </aside>
    </>
  );
}
