import { NextRequest, NextResponse } from "next/server";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const VISA_CARD = "4187 8000 0133 7245";
const RECIPIENT = "Sanjarbek Xabibullayev";

async function sendTelegramMessage(chatId: number | string, text: string) {
  if (!TELEGRAM_BOT_TOKEN) {
    console.error("TELEGRAM_BOT_TOKEN is missing in environment variables");
    return;
  }

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Telegram sendMessage failed:", response.status, errorText);
  }
}

export async function POST(req: NextRequest) {
  try {
    const update = await req.json();
    const message = update?.message;

    if (!message || !message.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = message.chat.id;
    const text = typeof message.text === "string" ? message.text.trim() : "";

    if (text === "/start") {
      const replyText = [
        "✨ <b>KidsAI Magic Studio — USD ($) Payment Bot</b>",
        "",
        `💳 <b>Visa:</b> <code>${VISA_CARD}</code> (Agrobank)`,
        `👤 <b>Recipient:</b> ${RECIPIENT}`,
        "💵 <b>Price:</b> $10 USD (50 Credits / Kredit)",
        "",
        "🇬🇧 <b>How to pay:</b>",
        "1. Transfer $10 to the Visa card above.",
        "2. Send the payment screenshot to this chat.",
        "3. Credits will be added within 5 minutes!",
        "",
        "🇺🇿 <b>To'lov tartibi:</b>",
        "1. $10 ni yuqoridagi Visa kartaga o'tkazing.",
        "2. To'lov chekini shu chatga yuboring.",
        "3. Kreditlar 5 daqiqada balansingizga qo'shiladi!",
      ].join("\n");

      await sendTelegramMessage(chatId, replyText);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Webhook error:", error);
    // Telegram qayta-qayta urinishini kamaytirish uchun 200 yoki 500 qaytarish mumkin
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Telegram webhook endpoint is active.",
  });
}
