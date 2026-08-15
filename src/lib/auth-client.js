import { createAuthClient } from "better-auth/react";
import { env } from "@/config/env";

export const authClient = createAuthClient({
  baseURL: env.auth.baseUrl,
  basePath: env.auth.basePath,
});
