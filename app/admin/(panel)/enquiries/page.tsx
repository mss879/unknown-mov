import {
  fetchDropSignups,
  fetchEnquiries,
  fetchHourSignups,
} from "@/lib/admin-data";
import { isAdminBackendConfigured } from "@/lib/supabase-admin";
import { setEnquiryStatus, setHourSignupStatus } from "@/lib/admin-actions";
import {
  EmptyState,
  NotConnected,
  Panel,
  shortDate,
  StatusPill,
} from "@/components/admin/ui";

function ActionButton({
  action,
  id,
  status,
  label,
  primary = false,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  status: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button
        type="submit"
        className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
          primary
            ? "bg-ink text-bone hover:bg-navy"
            : "border border-ink/15 text-ink/50 hover:border-ink hover:text-ink"
        }`}
      >
        {label}
      </button>
    </form>
  );
}

export default async function AdminEnquiriesPage() {
  if (!isAdminBackendConfigured) return <NotConnected />;

  const [enquiries, hourSignups, dropSignups] = await Promise.all([
    fetchEnquiries(),
    fetchHourSignups(),
    fetchDropSignups(),
  ]);

  const activeEnquiries = enquiries.filter((e) => e.status !== "archived");
  const archivedCount = enquiries.length - activeEnquiries.length;
  const activeHour = hourSignups.filter((s) => s.status !== "archived");

  return (
    <div className="space-y-6">
      <Panel
        title={`Contact messages — ${activeEnquiries.length} open${
          archivedCount > 0 ? `, ${archivedCount} archived` : ""
        }`}
      >
        {activeEnquiries.length === 0 ? (
          <EmptyState>The inbox is quiet. That is allowed.</EmptyState>
        ) : (
          <ul className="space-y-4">
            {activeEnquiries.map((e) => (
              <li key={e.id} className="rounded-3xl border border-ink/10 p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-sm font-semibold">{e.name}</p>
                      <StatusPill status={e.status} />
                      <span className="eyebrow text-ink/40">{e.topic}</span>
                    </div>
                    <p className="mt-1 text-xs text-ink/50">
                      <a href={`mailto:${e.email}`} className="underline underline-offset-4 hover:text-olive">
                        {e.email}
                      </a>{" "}
                      · {shortDate(e.created_at)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {e.status === "new" && (
                      <ActionButton action={setEnquiryStatus} id={e.id} status="read" label="Mark read" primary />
                    )}
                    {(e.status === "new" || e.status === "read") && (
                      <ActionButton
                        action={setEnquiryStatus}
                        id={e.id}
                        status="replied"
                        label="Mark replied"
                        primary={e.status === "read"}
                      />
                    )}
                    <ActionButton action={setEnquiryStatus} id={e.id} status="archived" label="Archive" />
                  </div>
                </div>
                <p className="mt-4 whitespace-pre-line rounded-2xl bg-stone/30 px-5 py-4 text-sm leading-relaxed text-ink/75">
                  {e.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title={`Unknown Hour signups — ${activeHour.length} active`}>
        {activeHour.length === 0 ? (
          <EmptyState>Nobody has raised a hand yet. The hour will come.</EmptyState>
        ) : (
          <ul className="divide-y divide-ink/5">
            {activeHour.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm font-semibold">{s.name}</p>
                    <StatusPill status={s.mode} />
                    <StatusPill status={s.status} />
                  </div>
                  <p className="mt-1 text-xs text-ink/50">
                    <a href={`mailto:${s.email}`} className="underline underline-offset-4 hover:text-olive">
                      {s.email}
                    </a>{" "}
                    · {s.city} · {s.discipline} · {shortDate(s.created_at)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.status === "new" && (
                    <ActionButton action={setHourSignupStatus} id={s.id} status="contacted" label="Mark contacted" primary />
                  )}
                  <ActionButton action={setHourSignupStatus} id={s.id} status="archived" label="Archive" />
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title={`Drop list — ${dropSignups.length} on the list`}>
        {dropSignups.length === 0 ? (
          <EmptyState>The list is empty. It will not stay that way.</EmptyState>
        ) : (
          <div>
            <div className="flex flex-wrap gap-2">
              {dropSignups.slice(0, 60).map((s) => (
                <span key={s.id} className="rounded-full border border-ink/10 px-4 py-2 text-sm text-ink/70">
                  {s.email}
                </span>
              ))}
              {dropSignups.length > 60 && (
                <span className="eyebrow self-center text-ink/40">
                  + {dropSignups.length - 60} more
                </span>
              )}
            </div>
            <p className="mt-4 text-xs text-ink/45">
              One quiet email per drop. Export the full list from the Supabase dashboard
              (drop_list_signups) when a moment opens.
            </p>
          </div>
        )}
      </Panel>
    </div>
  );
}
