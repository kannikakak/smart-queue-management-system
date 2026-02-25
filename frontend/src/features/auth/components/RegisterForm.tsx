"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  BranchIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  RoleIcon,
  UserIcon
} from "@/components/ui/FormIcons";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SelectField } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/features/auth/context";
import { RegisterInput, UserRole } from "@/features/auth/types";
import { validateRegister } from "@/features/auth/validation";

const INITIAL_REGISTER: RegisterInput = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "CUSTOMER",
  branchName: ""
};

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "CUSTOMER", label: "Customer" },
  { value: "STAFF", label: "Staff" },
  { value: "MANAGER", label: "Branch Manager" }
];

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState<RegisterInput>(INITIAL_REGISTER);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    setSubmitMessage("");

    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setSubmitting(true);
      await register(form);
      setSubmitMessage("Registration successful. Redirecting to dashboard...");
      router.push("/dashboard");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Registration failed. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form auth-form" onSubmit={handleSubmit} noValidate>
      <TextField
        id="fullName"
        label="Full Name"
        placeholder="Your full name"
        autoComplete="name"
        value={form.fullName}
        error={errors.fullName}
        leadingIcon={<UserIcon />}
        onChange={(value) =>
          setForm((previous) => ({ ...previous, fullName: value }))
        }
      />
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
        autoComplete="new-password"
        placeholder="At least 8 characters"
        value={form.password}
        error={errors.password}
        leadingIcon={<LockIcon />}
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
      <TextField
        id="confirmPassword"
        label="Confirm Password"
        type={showConfirmPassword ? "text" : "password"}
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={form.confirmPassword}
        error={errors.confirmPassword}
        leadingIcon={<LockIcon />}
        trailingNode={
          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowConfirmPassword((previous) => !previous)}
            aria-label={
              showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"
            }
          >
            {showConfirmPassword ? (
              <EyeOffIcon size={19} />
            ) : (
              <EyeIcon size={19} />
            )}
          </button>
        }
        onChange={(value) =>
          setForm((previous) => ({ ...previous, confirmPassword: value }))
        }
      />

      <SelectField
        id="role"
        label="Role"
        value={form.role}
        options={ROLE_OPTIONS}
        error={errors.role}
        leadingIcon={<RoleIcon />}
        onChange={(value) =>
          setForm((previous) => ({ ...previous, role: value as UserRole }))
        }
      />
      <TextField
        id="branchName"
        label="Branch"
        placeholder="e.g. Phnom Penh Main Branch"
        value={form.branchName}
        error={errors.branchName}
        leadingIcon={<BranchIcon />}
        onChange={(value) =>
          setForm((previous) => ({ ...previous, branchName: value }))
        }
      />

      {submitMessage ? <p className="message-success">{submitMessage}</p> : null}
      {submitError ? <p className="message-error">{submitError}</p> : null}

      <PrimaryButton className="btn-block" disabled={submitting} type="submit">
        {submitting ? "Creating account..." : "Create account"}
      </PrimaryButton>

      <div className="auth-divider" />
      <p className="auth-footnote">
        Already have an account?{" "}
        <Link className="inline-link" href="/login">
          Log in
        </Link>
      </p>
    </form>
  );
}
