import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="auth-brand">
          <Sparkles /> ProjectCamp
        </div>

        <div className="art-copy">
          <p className="eyebrow">TEAMWORK, WITHOUT THE CHAOS</p>
          <h1>
            Turn ideas into
            <br />
            <span>shipped work.</span>
          </h1>
          <p>
            Plan projects, assign work and keep your team moving from one
            focused workspace.
          </p>
        </div>

        <div className="art-stats">
          <div>
            <strong>3</strong>
            <span>workspace roles</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>projects &amp; tasks</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>team visibility</span>
          </div>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-inner">
          <div className="auth-mobile-brand">
            <Sparkles size={18} /> ProjectCamp
          </div>

          <p className="eyebrow">WELCOME</p>
          <h2>{title}</h2>
          <p className="auth-subtitle">{subtitle}</p>

          {children}
        </div>
      </div>
    </div>
  );
}
