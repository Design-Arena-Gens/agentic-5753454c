import { NextRequest } from 'next/server';
import { getDb } from '@/lib/firebaseAdmin';

export async function POST(req: NextRequest) {
  const db = getDb();
  const body = await req.json();
  const resultCode = body?.Body?.stkCallback?.ResultCode;
  const metadata = body?.Body?.stkCallback?.CallbackMetadata?.Item ?? [];
  const mpesaReceipt = metadata.find((i: any) => i.Name === 'MpesaReceiptNumber')?.Value;
  const amount = metadata.find((i: any) => i.Name === 'Amount')?.Value;
  const phone = metadata.find((i: any) => i.Name === 'PhoneNumber')?.Value;
  const bookingId = body?.Body?.stkCallback?.CheckoutRequestID;

  await db.collection('mpesa_callbacks').add({ body, createdAt: Date.now() });

  const success = resultCode === 0;
  const snap = await db.collection('payments').where('stk.CheckoutRequestID','==', bookingId).limit(1).get();
  if (!snap.empty) {
    const doc = snap.docs[0];
    await doc.ref.update({ status: success ? 'success' : 'failed', mpesaReceipt, amount, phone });
    if (success) {
      const bookingRef = doc.get('bookingId');
      if (bookingRef) {
        try { await db.collection('bookings').doc(bookingRef).update({ status: 'paid' }); } catch {}
      }
    }
  }

  return Response.json({ ok: true });
}
