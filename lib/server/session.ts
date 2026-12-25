import { cookies } from "next/headers";
import { SESSION_COOKIE, hashValue } from "./auth";

export async function getSessionTokenHash(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return hashValue(token);
}
