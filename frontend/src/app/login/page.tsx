import { AuthPanel } from "@/components/auth/AuthPanel";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="page-shell auth-page">
      <AuthPanel
        title="Welcome Back"
        subtitle="Log in to manage your SmartQ account securely."
      >
        <LoginForm />
      </AuthPanel>
    </main>
  );
}
