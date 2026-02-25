import type { ReactNode } from "react";

type AuthPanelProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthPanel({ title, subtitle, children }: AuthPanelProps) {
  return (
    <section className="auth-stage">
      <div className="auth-card">
        <div className="auth-brand-row">
          <span className="auth-badge">SQ</span>
          <div className="stack-sm">
            <span className="auth-brand">SmartQ</span>
            <p className="auth-brand-subtitle">Banking Appointment and Queue</p>
          </div>
        </div>
        <div className="stack-sm auth-header">
          <h2 className="auth-title">{title}</h2>
          <p className="auth-subtitle">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
