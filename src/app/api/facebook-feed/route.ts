// app/api/facebook-feed/route.ts
import { NextResponse } from "next/server";

const PAGE_ID = process.env.FACEBOOK_PAGE_ID;
const ACCESS_TOKEN = process.env.FACEBOOK_ACCESS_TOKEN;

export async function GET() {
  if (!PAGE_ID || !ACCESS_TOKEN) {
    console.error(
      "Variables manquantes :",
      "FACEBOOK_PAGE_ID =",
      PAGE_ID,
      "FACEBOOK_ACCESS_TOKEN =",
      ACCESS_TOKEN ? "défini" : "NON défini"
    );
    return NextResponse.json(
      { error: "Configuration serveur invalide." },
      { status: 500 }
    );
  }

  const url = `https://graph.facebook.com/v21.0/${PAGE_ID}/posts?access_token=${ACCESS_TOKEN}&fields=message,created_time,permalink_url,attachments&limit=5`;

  const res = await fetch(url);
  const rawData = await res.json();

  if (!res.ok) {
    console.error("Erreur Facebook :", res.status, rawData);
    return NextResponse.json(
      { error: "Erreur Facebook", details: rawData },
      { status: res.status }
    );
  }

  return NextResponse.json(rawData);
}