import PageHeader from "@/components/PageHeader";
import Shell from "@/components/Shell";

export default function UserNotFound() {
  return (
    <Shell>
      <PageHeader title="Profile" />
      <p className="px-5 py-5 text-stone-500">User not found</p>
    </Shell>
  );
}
