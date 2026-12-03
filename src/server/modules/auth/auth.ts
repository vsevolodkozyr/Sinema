import { betterAuth } from "better-auth";
import { username } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/server/db/db";
import { createAuthMiddleware, APIError } from "better-auth/api";

export const auth = betterAuth({
  database: db,

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    autoSignIn: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },

  advanced: {
    database: {
      generateId: "serial",
    },
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "client",
        input: false,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") {
        return;
      }

      const username = ctx.body?.username;

      if (
        typeof username !== "string" ||
        !/^[a-zA-Z0-9_.]{3,30}$/.test(username)
      ) {
        throw new APIError("BAD_REQUEST", {
          message:
            "Username must contain 3–30 letters, numbers, underscores or dots.",
        });
      }
    }),
  },
  plugins: [username(), nextCookies()],
});
