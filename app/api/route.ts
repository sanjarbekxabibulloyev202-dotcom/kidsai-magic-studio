import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const update = await req.json();

    if (update.pre_checkout_query) {
      const queryId = update.pre_checkout_query.id;
      await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerPreCheckoutQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pre_checkout_query_id: queryId, ok: true }),
      });
      return NextResponse.json({ ok: true });
    }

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