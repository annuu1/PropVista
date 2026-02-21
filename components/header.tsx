import { HeaderShell } from "@/components/header-shell";
import { getHeaderLocations } from "@/lib/properties";
import { getSession } from "@/lib/session";

export async function Header() {
  const [session, locations] = await Promise.all([getSession(), getHeaderLocations()]);

  return (
    <HeaderShell
      locations={locations}
      sessionUser={session?.user ? { name: session.user.name, role: session.user.role } : null}
    />
  );
}
