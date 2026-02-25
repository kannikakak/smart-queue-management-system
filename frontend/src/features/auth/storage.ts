import { AuthUser, LoginInput, RegisterInput } from "@/features/auth/types";

type StoredUser = AuthUser & {
  password: string;
};

const USERS_KEY = "smartq.users";
const SESSION_KEY = "smartq.session";

function isBrowser() {
  return typeof window !== "undefined";
}

function readUsers(): StoredUser[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function writeSession(user: AuthUser | null) {
  if (!isBrowser()) return;
  if (!user) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSessionUser(): AuthUser | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearSession() {
  writeSession(null);
}

export function registerWithLocalStore(input: RegisterInput): AuthUser {
  const users = readUsers();

  const exists = users.some(
    (user) => user.email.toLowerCase() === input.email.trim().toLowerCase()
  );
  if (exists) {
    throw new Error("An account with this email already exists.");
  }

  const nextUser: StoredUser = {
    id: crypto.randomUUID(),
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    branchName: input.branchName.trim(),
    // Frontend-only placeholder. Password handling will move to backend auth API.
    password: input.password
  };

  users.push(nextUser);
  writeUsers(users);

  const sessionUser: AuthUser = {
    id: nextUser.id,
    fullName: nextUser.fullName,
    email: nextUser.email,
    role: nextUser.role,
    branchName: nextUser.branchName
  };
  writeSession(sessionUser);
  return sessionUser;
}

export function loginWithLocalStore(input: LoginInput): AuthUser {
  const users = readUsers();
  const account = users.find(
    (user) => user.email.toLowerCase() === input.email.trim().toLowerCase()
  );

  if (!account || account.password !== input.password) {
    throw new Error("Invalid email or password.");
  }

  const sessionUser: AuthUser = {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    role: account.role,
    branchName: account.branchName
  };

  writeSession(sessionUser);
  return sessionUser;
}
