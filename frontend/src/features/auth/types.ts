export type UserRole = "CUSTOMER" | "STAFF" | "MANAGER";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  branchName: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  branchName: string;
};

export type AuthFieldErrors<T extends string> = Partial<Record<T, string>>;
