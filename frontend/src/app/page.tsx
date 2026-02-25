import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="home-hero">
        <div className="stack-sm">
          <p className="muted">Smart Banking Appointment and Queue System</p>
          <h1>SmartQ branch experience starts with better flow.</h1>
        </div>
        <p>
          Frontend foundation is now ready. Start with authentication and then
          continue with appointment booking, live queue tracking, and analytics.
        </p>
        <div className="home-actions">
          <Link className="btn btn-primary" href="/login">
            Login
          </Link>
          <Link className="btn btn-outline" href="/register">
            Register
          </Link>
        </div>
      </section>
    </main>
  );
}
