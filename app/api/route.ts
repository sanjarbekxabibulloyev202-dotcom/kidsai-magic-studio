import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const update = await req.json();

    // 1. /start bosilganda karta rekvizitlarini yuborish
    if (update.message && update.message.text === '/start') {
      const tgUserId = update.message.chat.id;
      const startText =
        `✨ *KidsAI Magic Studio — USD ($) Payment Bot*\n\n` +
        `💳 Visa: \`4187 8000 0133 7245\` (Agrobank)\n` +
        `👤 Recipient: Sanjarbek Xabibullayev\n` +
        `💵 Price: $10 USD (50 Credits / Kredit)\n\n` +
        `🇬🇧 1. Transfer $10 to the Visa card above.\n` +
        `2. Send the payment screenshot to this chat.\n` +
        `3. Credits will be added within 5 minutes!\n\n` +
        `🇺🇿 1. $10 ni yuqoridagi Visa kartaga o'tkazing.\n` +
        `2. To'lov chekini shu chatga yuboring.\n` +
        `3. Kreditlar 5 daqiqada balansingizga qo'shiladi!`;

      await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgUserId, text: startText, parse_mode: 'Markdown' }),
      });

      return NextResponse.json({ ok: true });
    }

    // 2. Telegram Stars pre-checkout tasdiqlash
    if (update.pre_checkout_query) {
      const queryId = update.pre_checkout_query.id;
      await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerPreCheckoutQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pre_checkout_query_id: queryId, ok: true }),
      });
      return NextResponse.json({ ok: true });
    }

    // 3. Muvaffaqiyatli to'lovdan so'ng kredit qo'shish
    if (update.message && update.message.successful_payment) {
      const tgUserId = update.message.from.id;
      const addedCredits = 50;

      const { error } = await supabase.rpc('add_credits_by_telegram', {
        tg_id: tgUserId,
        credit_amount: addedCredits,
      });

      const text = error
        ? "⚠️ Kredit qo'shishda xatolik yuz berdi."
        : `🎉 **To'lov o'tdi!** Profilingizga **+${addedCredits} kredit** avtomatik qo'shildi!`;

      await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgUserId, text, parse_mode: 'Markdown' }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}