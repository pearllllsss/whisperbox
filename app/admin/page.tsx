"use client";

import { useState } from "react";

type Confession = {
  id: string;
  content: string;
  status: string;
  created_at: string; // ✅ Supabase column name
};

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [items, setItems] = useState<Confession[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadInbox() {
    setLoading(true);
    setMsg(null);

    try {
      const res = await fetch(`/api/admin/inbox?key=${encodeURIComponent(key)}`);
      const data = await res.json();

      if (!res.ok) {
        setItems([]);
        setMsg(data?.error ?? "Error loading inbox");
        return;
      }

      setItems(Array.isArray(data?.data) ? data.data : []);
      setMsg(`✅ Loaded ${Array.isArray(data?.data) ? data.data.length : 0} confessions`);
    } catch {
      setItems([]);
      setMsg("Network error. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text: string) {
    await navigator.clipboard.writeText(text);
    setMsg("Copied ✅");
    setTimeout(() => setMsg(null), 1200);
  }

  return (
    <main className="min-h-screen p-6 flex justify-center">
      <div className="w-full max-w-3xl space-y-4">
        <h1 className="text-3xl font-bold">Private Admin Inbox</h1>

        <div className="rounded-2xl border p-4 space-y-3">
          <div className="text-sm text-gray-600">
            Enter your ADMIN_KEY to load confessions.
          </div>

          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border p-3"
              placeholder="ADMIN_KEY"
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
            <button
              className="rounded-xl bg-black text-white px-4 py-2 disabled:opacity-50"
              onClick={loadInbox}
              disabled={loading || key.trim().length === 0}
            >
              {loading ? "Loading..." : "Load inbox"}
            </button>
          </div>

          {msg && <div className="text-sm">{msg}</div>}
        </div>

        <div className="space-y-3">
          {items.map((c) => (
            <div key={c.id} className="rounded-2xl border p-4">
              <div className="text-xs text-gray-500 flex items-center justify-between gap-2">
                <span>
                  {new Date(c.created_at).toLocaleString()} • {c.status}
                </span>
                <button
                  className="text-xs underline"
                  onClick={() => copyText(c.content)}
                >
                  Copy
                </button>
              </div>

              <div className="mt-2 whitespace-pre-wrap text-base">{c.content}</div>
            </div>
          ))}

          {items.length === 0 && (
            <div className="text-sm text-gray-600">
              No items loaded yet (or inbox is empty).
            </div>
          )}
        </div>

        <a className="text-sm underline" href="/">
          ← Back to submit page
        </a>
      </div>
    </main>
  );
}
