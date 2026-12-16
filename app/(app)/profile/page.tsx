import { currentUser } from "@clerk/nextjs/server";
import simple from "@/components/layout/SimplePage.module.css";

export default async function ProfilePage() {
  const user = await currentUser();

  const name = user?.fullName || user?.firstName || user?.lastName || "—";
  const email = user?.primaryEmailAddress?.emailAddress ?? "—";

  return (
    <main className={simple.page}>
      <h1>Profile</h1>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </main>
  );
}
