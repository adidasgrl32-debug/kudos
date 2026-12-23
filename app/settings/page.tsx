import DeleteAccountButton from "@/components/DeleteAccountButton";
import PageHeader from "@/components/PageHeader";
import Shell from "@/components/Shell";
import { canSwitchUser, getMe } from "@/lib/session";

export default async function SettingsPage() {
  const me = await getMe();

  return (
    <Shell>
      <PageHeader title="Settings" />
      {canSwitchUser && (
        <section className="px-5 py-5">
          <h2 className="font-semibold">Account</h2>
          <p className="mb-3 text-sm text-stone-500">
            {me.handle === "you"
              ? "Switch to another member to delete their account."
              : `Delete @${me.handle}, and sign back in as you.`}
          </p>
          <DeleteAccountButton disabled={me.handle === "you"} />
        </section>
      )}
    </Shell>
  );
}
