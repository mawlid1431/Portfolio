"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import AdminModal from "./AdminModal";
import AdminViewField from "./AdminViewField";
import AdminEntityCard, { adminGridClass } from "./AdminEntityCard";
import {
  btnDanger,
  btnGhost,
  formatDate,
  useAdminTokenHash,
} from "@/lib/admin/hooks";

type MessageItem = NonNullable<
  ReturnType<typeof useQuery<typeof api.messages.list>>
>[number];

export default function MessagesPanel() {
  const tokenHash = useAdminTokenHash();
  const messages = useQuery(
    api.messages.list,
    tokenHash ? { tokenHash } : "skip",
  );
  const markRead = useMutation(api.messages.markRead);
  const markUnread = useMutation(api.messages.markUnread);
  const remove = useMutation(api.messages.remove);

  const [viewItem, setViewItem] = useState<MessageItem | null>(null);

  if (!tokenHash || messages === undefined) {
    return <p className="text-sm text-cream-dim">Loading messages…</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-cream-dim">
        Submissions from the Get in touch form on your site.
      </p>

      <AdminModal
        open={viewItem !== null}
        onClose={() => setViewItem(null)}
        title="Message details"
        description={
          viewItem
            ? `Received ${formatDate(viewItem.createdAt)}`
            : undefined
        }
        size="md"
        footer={
          viewItem ? (
            <>
              {!viewItem.read ? (
                <button
                  type="button"
                  className={btnGhost}
                  onClick={() => {
                    void markRead({ tokenHash, messageId: viewItem._id });
                    setViewItem({ ...viewItem, read: true });
                  }}
                >
                  Mark read
                </button>
              ) : (
                <button
                  type="button"
                  className={btnGhost}
                  onClick={() => {
                    void markUnread({ tokenHash, messageId: viewItem._id });
                    setViewItem({ ...viewItem, read: false });
                  }}
                >
                  Mark unread
                </button>
              )}
              <button
                type="button"
                className={btnDanger}
                onClick={() => {
                  void remove({ tokenHash, messageId: viewItem._id });
                  setViewItem(null);
                }}
              >
                Delete
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => setViewItem(null)}
              >
                Close
              </button>
            </>
          ) : undefined
        }
      >
        {viewItem && (
          <div className="flex flex-col gap-4">
            <AdminViewField label="Name" value={viewItem.name} />
            <AdminViewField label="Email" value={viewItem.email} />
            <AdminViewField label="Budget" value={viewItem.budget} />
            <AdminViewField label="Message" value={viewItem.message} />
            <AdminViewField
              label="Status"
              value={viewItem.read ? "Read" : "Unread"}
            />
          </div>
        )}
      </AdminModal>

      <div className={adminGridClass}>
        {messages.map((m) => (
          <AdminEntityCard
            key={m._id}
            title={m.name}
            subtitle={m.email}
            meta={`${formatDate(m.createdAt)} · ${m.budget}`}
            badge={
              !m.read ? (
                <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-ink">
                  New
                </span>
              ) : undefined
            }
            className={
              m.read
                ? undefined
                : "border-accent/30 bg-accent/5"
            }
            onView={() => setViewItem(m)}
            onDelete={() => void remove({ tokenHash, messageId: m._id })}
          >
            {m.message}
          </AdminEntityCard>
        ))}
      </div>
      {messages.length === 0 && (
        <p className="text-sm text-cream-dim">No get in touch submissions yet.</p>
      )}
    </div>
  );
}
