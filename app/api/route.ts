import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_KEY!);

const VISA_CARD = "4187 8000 0133 7245";
const RECIPIENT = "Sanjarbek Xabibullayev";

async function sendTelegramMessage(chatId: number | string, text: string) {
  if (!TELEGRAM_BOT_TOKEN) return;
  await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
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

    // 1. Foydalanuvchini Supabase bazasida izlash yoki yaratish
    let { data: user } = await supabase
      .from("users")
      .select("*")
      .eq("telegram_id", chatId)
      .single();

    if (!user) {
      const { data: newUser } = await supabase
        .from("users")
        .insert([{ telegram_id: chatId, credits: 0 }])
        .select()
        .single();
      user = newUser;
    }

    // 2. /start bosilganda balans va rekvizitlarni ko'rsatish
    if (text === "/start") {
      const replyText = [
        "✨ <b>KidsAI Magic Studio — USD ($) Payment Bot</b>",
        "",
        `💰 <b>Sizning balansingiz:</b> ${user?.credits || 0} Kredit`,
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
        "2. To'lov chekini (rasmini) shu chatga yuboring.",
        "3. Admin tasdiqlagach, 50 kredit balansingizga qo'shiladi!",
      ].join("\n");

      await sendTelegramMessage(chatId, replyText);
    } 
    // 3. Foydalanuvchi to'lov chekini (rasmini) yuborganda
    else if (message.photo) {
      await sendTelegramMessage(
        chatId,
        "✅ <b>To'lov chekingiz qabul qilindi!</b>\nTekshiruvdan so'ng 5 daqiqa ichida 50 kredit balansingizga qo'shiladi."
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, message: "Webhook is active" });
}
