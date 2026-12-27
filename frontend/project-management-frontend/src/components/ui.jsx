import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function Avatar({ name = 'User', small = false }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return <div className={`avatar ${small ? 'small' : ''}`}>{initials}</div>;
}

export function Metric({ icon: Icon, label, value }) {
  return (
    <div className="metric">
      <div className="metric-icon">
        <Icon size={19} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export function ProjectRow({ project }) {
  return (
    <Link className="project-row" to={`/projects/${project._id}`}>
      <div className="project-logo">
        {project.name?.slice(0, 2).toUpperCase()}
      </div>
      <div className="project-info">
        <strong>{project.name}</strong>
        <span>{project.description || 'No description added'}</span>
      </div>
      <span className="role-pill">{project.role || 'member'}</span>
      <ArrowLeft className="row-arrow" size={17} />
    </Link>
  );
}

export function Modal({ title, onClose, children }) {
  function handleBackdropMouseDown(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div className="modal">
        <div className="modal-head">
          <h3>{title}</h3>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Empty({ icon: Icon, title, text, action }) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <Icon size={22} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}

export function Skeleton() {
  return (
    <div className="skeleton-list">
      <div />
      <div />
      <div />
    </div>
  );
}
