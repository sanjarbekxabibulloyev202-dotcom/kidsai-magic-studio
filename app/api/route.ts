import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const ADMIN_ID = 8459070250; // <-- O'zingizning Telegram ID raqamingizni kiriting

const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_KEY!);

const VISA_CARD = "4187 8000 0133 7245";
const RECIPIENT = "Sanjarbek Xabibullayev";

async function sendTelegramMessage(chatId: number | string, text: string) {
  if (!TELEGRAM_BOT_TOKEN) return;

  await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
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

    // 1. Admin buyrug'i: /add <telegram_id> <kredit_miqdori>
    if (text.startsWith("/add ") && chatId === ADMIN_ID) {
      const parts = text.split(/\s+/);
      const targetId = Number(parts[1]);
      const addAmount = Number(parts[2]);

      if (!targetId || !addAmount || Number.isNaN(targetId) || Number.isNaN(addAmount)) {
        await sendTelegramMessage(
          chatId,
          "❌ Format noto'g'ri. Namuna: <code>/add 123763475 50</code>"
        );
        return NextResponse.json({ ok: true });
      }

      const { data: targetUser } = await supabase
        .from("users")
        .select("credits")
        .eq("telegram_id", targetId)
        .single();

      const currentCredits = targetUser?.credits ?? 0;
      const newCredits = currentCredits + addAmount;

      const { error: upsertError } = await supabase
        .from("users")
        .upsert(
          { telegram_id: targetId, credits: newCredits },
          { onConflict: "telegram_id" }
        );

      if (upsertError) {
        console.error("Supabase upsert error:", upsertError);
        await sendTelegramMessage(chatId, "❌ Bazaga kredit yozishda xatolik yuz berdi.");
        return NextResponse.json({ ok: true });
      }

      await sendTelegramMessage(
        chatId,
        `✅ <b>${targetId}</b> foydalanuvchiga <b>+${addAmount}</b> kredit qo'shildi. Yangi balans: <b>${newCredits}</b> kredit.`
      );
      await sendTelegramMessage(
        targetId,
        `🎉 Tabriklaymiz! Balansingizga <b>+${addAmount}</b> kredit qo'shildi. Joriy balans: <b>${newCredits}</b> kredit.`
      );

      return NextResponse.json({ ok: true });
    }

    // 2. Foydalanuvchini Supabase bazasida izlash yoki yaratish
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

    // 3. /start bosilganda balans va rekvizitlarni ko'rsatish
    if (text === "/start") {
      const replyText = [
        "✨ <b>KidsAI Magic Studio — USD ($) Payment Bot</b>",
        "",
        `💰 <b>Sizning balansingiz:</b> ${user?.credits ?? 0} Kredit`,
        `🆔 <b>Sizning ID:</b> <code>${chatId}</code>`,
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
    // 4. Foydalanuvchi to'lov chekini (rasmini) yuborganda
    else if (message.photo) {
      await sendTelegramMessage(
        chatId,
        "✅ <b>To'lov chekingiz qabul qilindi!</b>\nTekshiruvdan so'ng 5 daqiqa ichida kredit balansingizga qo'shiladi."
      );

      if (ADMIN_ID && chatId !== ADMIN_ID) {
        const photoId = message.photo[message.photo.length - 1]?.file_id;
        await sendTelegramMessage(
          ADMIN_ID,
          [
            "📩 <b>Yangi to'lov cheki keldi!</b>",
            `👤 <b>Mijoz ID:</b> <code>${chatId}</code>`,
            `🖼 <b>File ID:</b> <code>${photoId || "mavjud"}</code>`,
            `➕ Kredit qo'shish uchun yuboring: <code>/add ${chatId} 50</code>`,
          ].join("\n")
        );
      }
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
