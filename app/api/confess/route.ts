import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    const body = raw ? JSON.parse(raw) : {};
    const content = String(body?.content ?? "").trim();

    if (content.length < 10) {
      return NextResponse.json(
        { error: "Too short (min 10 characters)." },
        { status: 400 }
      );
    }

    if (content.length > 1500) {
      return NextResponse.json(
        { error: "Too long (max 1500 characters)." },
        { status: 400 }
      );
    }

    const supabase = supabaseServer();
    const { error } = await supabase.from("confessions").insert({
      content,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Database error." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Bad request." },
      { status: 400 }
    );
  }
}
