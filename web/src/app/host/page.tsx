import { auth } from "next-auth";
import { redirect } from "next/navigation";
import NewListingForm from "@/components/NewListingForm";

export default async function Host() {
  const session = await auth();
  if (!session) redirect("/sign-in");
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold mb-4">Create a new listing</h1>
      <NewListingForm />
    </div>
  );
}
