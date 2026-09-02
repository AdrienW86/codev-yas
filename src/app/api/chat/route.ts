import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json(
      { error: "Message invalide" },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("Clé OpenAI manquante");
    return NextResponse.json(
      { error: "Clé API non configurée" },
      { status: 500 }
    );
  }

  const url = "https://api.openai.com/v1/chat/completions";

  const body = {
    model: "gpt-4o-mini", // ou "gpt-3.5-turbo" si tu préfères
    messages: [
      {
        role: "system",
        content:
          "Tu es un assistant virtuel utile, concis et poli, intégré dans un site web. " +
          "Réponds en français, de façon claire et directe.",
      },
      {
        role: "user",
        content: message,
      },
    ],
    temperature: 0.7,
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Erreur OpenAI :", res.status, errorText);
    return NextResponse.json(
      { error: "Erreur lors de la génération de la réponse" },
      { status: 500 }
    );
  }

  const data = await res.json();

  const text =
    data.choices?.[0]?.message?.content ??
    "Désolé, je n'ai pas pu générer de réponse.";

  return NextResponse.json({ reply: text });
}