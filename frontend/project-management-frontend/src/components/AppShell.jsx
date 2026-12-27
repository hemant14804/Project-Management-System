import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Avatar } from './ui.jsx';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
];

export default function AppShell({ children, user, onLogout }) {
  const location = useLocation();
  const displayName = user?.fullName || user?.username || 'User';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={17} />
          </div>
          <div>
            Project<span>Camp</span>
          </div>
        </div>

        <div className="side-label">WORKSPACE</div>

        <nav>
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={location.pathname.startsWith(to) ? 'active' : ''}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="side-card">
          <div className="side-icon">
            <ShieldCheck size={17} />
          </div>
          <div>
            <strong>
              {user?.isEmailVerified ? 'Verified account' : 'Verify your email'}
            </strong>
            <p>
              {user?.isEmailVerified
                ? 'Your workspace is protected.'
                : 'Check your inbox to unlock full access.'}
            </p>
          </div>
        </div>

        <div className="sidebar-bottom">
          <button type="button" onClick={onLogout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand">ProjectCamp</div>

          <div className="top-search">
            <Search size={17} />
            <input placeholder="Search projects, tasks..." />
          </div>

          <div className="top-actions">
            <button type="button" className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span />
            </button>

            <div className="user-chip">
              <Avatar name={displayName} small />
              <div>
                <strong>{displayName}</strong>
                <small>{user?.email || ''}</small>
              </div>
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
