import { headers } from "next/headers";
import { auth } from "./auth";
import { AppError } from "@/server/errors/AppError";

export async function getSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireSession() {
  const session = await getSession();

  if (!session) {
    throw new AppError(
      "UNAUTHENTICATED",
      "Please log in to continue."
    );
  }

  return session;
}

export async function requireAdmin() {
  const session = await requireSession();

  if (session.user.role !== "admin") {
    throw new AppError(
      "FORBIDDEN",
      "Administrator access is required."
    );
  }

  return session;
}

export async function requireClient() {
  const session = await requireSession();

  if (session.user.role !== "client") {
    throw new AppError(
      "FORBIDDEN",
      "A customer account is required."
    );
  }

  return session;
}