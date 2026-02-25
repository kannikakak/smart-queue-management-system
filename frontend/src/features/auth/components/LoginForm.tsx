"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon
} from "@/components/ui/FormIcons";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/features/auth/context";
import { LoginInput } from "@/features/auth/types";
import { validateLogin } from "@/features/auth/validation";

const INITIAL_LOGIN: LoginInput = {
  email: "",
  password: ""
};

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState<LoginInput>(INITIAL_LOGIN);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [infoMessage, setInfoMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    setInfoMessage("");

    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setSubmitting(true);
      await login(form);
      router.push("/dashboard");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Failed to login. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form auth-form" onSubmit={handleSubmit} noValidate>
      <TextField
        id="email"
        label="Email Address"
        type="email"
        autoComplete="email"
        placeholder="name@company.com"
        value={form.email}
        error={errors.email}
        leadingIcon={<MailIcon />}
        onChange={(value) => setForm((previous) => ({ ...previous, email: value }))}
      />
      <TextField
        id="password"
        label="Password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        placeholder="Enter your password"
        value={form.password}
        error={errors.password}
        leadingIcon={<LockIcon />}
        labelExtra={
          <button
            type="button"
            className="text-link"
            onClick={() =>
              setInfoMessage("Password reset will be available after backend setup.")
            }
          >
            Forgot Password?
          </button>
        }
        trailingNode={
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowPassword((previous) => !previous)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOffIcon size={19} /> : <EyeIcon size={19} />}
          </button>
        }
        onChange={(value) =>
          setForm((previous) => ({ ...previous, password: value }))
        }
      />

      <label className="remember-row">
        <input
          type="checkbox"
          checked={rememberDevice}
          onChange={(event) => setRememberDevice(event.target.checked)}
        />
        <span>Remember this device</span>
      </label>

      {infoMessage ? <p className="message-info">{infoMessage}</p> : null}
      {submitError ? <p className="message-error">{submitError}</p> : null}
      <PrimaryButton className="btn-block" disabled={submitting} type="submit">
        {submitting ? "Logging in..." : "Log In"}
      </PrimaryButton>

      <div className="auth-divider" />
      <p className="auth-footnote">
        Don&apos;t have an account?{" "}
        <Link className="inline-link" href="/register">
          Create an account
        </Link>
      </p>
    </form>
  );
}
