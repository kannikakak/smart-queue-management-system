"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAuth } from "@/features/auth/context";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <main className="page-shell">
        <p className="muted">Loading your dashboard...</p>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="home-hero">
        <div className="stack-sm">
          <p className="muted">Dashboard (Frontend Placeholder)</p>
          <h1>Hello, {user.fullName}</h1>
          <p className="muted">
            Role: <strong>{user.role}</strong> | Branch:{" "}
            <strong>{user.branchName}</strong>
          </p>
        </div>

        <div className="dashboard-grid">
          <article className="card">
            <h3>Appointments</h3>
            <p className="muted">Upcoming bookings will appear here.</p>
          </article>
          <article className="card">
            <h3>Live Queue</h3>
            <p className="muted">Real-time queue status will appear here.</p>
          </article>
          <article className="card">
            <h3>Analytics</h3>
            <p className="muted">Operational insights will be available here.</p>
          </article>
        </div>

        <div className="home-actions">
          <PrimaryButton
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Logout
          </PrimaryButton>
          <Link className="btn btn-outline" href="/">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
