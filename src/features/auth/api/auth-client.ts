import { createAuthClient } from "better-auth/react";

import {
  usernameClient,
  inferAdditionalFields,
} from "better-auth/client/plugins";

import type { auth } from "@/server/modules/auth/auth"; // fix

export const authClient = createAuthClient({
  plugins: [usernameClient(), inferAdditionalFields<typeof auth>()],
});

export type AuthSession = typeof authClient.$Infer.Session;
export type AuthUser = AuthSession["user"];
