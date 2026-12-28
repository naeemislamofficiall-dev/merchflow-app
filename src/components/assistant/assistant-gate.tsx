"use client";

import { usePathname } from "next/navigation";
import { AssistantBot } from "./assistant-bot";

// Bot mounts fresh every time you leave the login page,
// so the loader -> middle -> corner intro plays again after login.
export function AssistantGate() {
  const pathname = usePathname();
  if (pathname === "/login") return null;
  return <AssistantBot />;
}
