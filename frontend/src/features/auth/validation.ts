import { AuthFieldErrors, LoginInput, RegisterInput } from "@/features/auth/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(
  input: LoginInput
): AuthFieldErrors<keyof LoginInput> {
  const errors: AuthFieldErrors<keyof LoginInput> = {};

  if (!input.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = "Enter a valid email.";
  }

  if (!input.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateRegister(
  input: RegisterInput
): AuthFieldErrors<keyof RegisterInput> {
  const errors: AuthFieldErrors<keyof RegisterInput> = {};

  if (!input.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!input.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = "Enter a valid email.";
  }

  if (!input.password) {
    errors.password = "Password is required.";
  } else if (input.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  if (!input.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (input.password !== input.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!input.role) {
    errors.role = "Role is required.";
  }

  if (!input.branchName.trim()) {
    errors.branchName = "Branch name is required.";
  }

  return errors;
}
