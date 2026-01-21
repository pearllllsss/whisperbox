"use client";

import { useState } from "react";

export default function HomePage() {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function submit() {
    setMsg(null);

    const res = await fetch("/api/confess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ content: text }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data.error ?? "Submission failed");
      return;
    }

    setText("");
    setMsg("Submitted (pending approval) ✅");
  }

  return (
    <main className="min-h-screen p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">Anonymous Confessions</h1>
        <p className="text-sm text-gray-600">
          Don’t include names, emails, phone numbers, or addresses.
        </p>

        <textarea
          className="w-full h-48 rounded-xl border p-3"
          placeholder="Write your confession..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {text.length}/1500
          </span>
          <button
            onClick={submit}
            className="rounded-xl bg-black px-4 py-2 text-white"
          >
            Submit
          </button>
        </div>

        {msg && <div className="text-sm">{msg}</div>}

        <a className="text-sm underline" href="/admin">
          Admin inbox (private) →
        </a>
      </div>
    </main>
  );
}
