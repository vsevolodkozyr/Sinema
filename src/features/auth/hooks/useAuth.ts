"use client";

import { authClient } from "../api/auth-client";

export function useAuth() {
  const { data, isPending, isRefetching, error, refetch } =
    authClient.useSession();

  const user = data?.user ?? null;
  const session = data?.session ?? null;

  return {
    user,
    session,
    isPending,
    isRefetching,
    isAuthenticated: !!user,
    error,
    refetch,
  };
}
