import { cookies } from "next/headers";
import AdminManager from "./AdminManager";
import {
  adminSessionCookieName,
  hasValidAdminSession,
} from "../lib/admin-session";

export const metadata = {
  title: "Admin | Trilok Neupane",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isUnlocked = hasValidAdminSession(
    cookieStore.get(adminSessionCookieName)?.value,
  );

  return <AdminManager initialIsUnlocked={isUnlocked} />;
}
