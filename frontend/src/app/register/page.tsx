import { AuthPanel } from "@/components/auth/AuthPanel";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="page-shell auth-page">
      <AuthPanel
        title="Create Account"
        subtitle="Sign up to start booking branch appointments with SmartQ."
      >
        <RegisterForm />
      </AuthPanel>
    </main>
  );
}
