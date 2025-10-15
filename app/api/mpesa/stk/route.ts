import { NextRequest } from 'next/server';
import { getDb } from '@/lib/firebaseAdmin';
import { corsHeaders } from '@/lib/cors';

async function getAccessToken() {
  const key = process.env.DARAJA_CONSUMER_KEY!;
  const secret = process.env.DARAJA_CONSUMER_SECRET!;
  const auth = Buffer.from(`${key}:${secret}`).toString('base64');
  const env = process.env.DARAJA_ENV === 'production' ? 'api.safaricom.co.ke' : 'sandbox.safaricom.co.ke';
  const res = await fetch(`https://${env}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const json = await res.json();
  return json.access_token as string;
}

export async function OPTIONS(req: NextRequest) {
  return new Response(null, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { bookingId, amount, phone } = body as { bookingId: string; amount: number; phone: string };
  if (!bookingId || !amount || !phone) return new Response('Missing fields', { status: 400 });

  const db = getDb();
  const env = process.env.DARAJA_ENV === 'production' ? 'api.safaricom.co.ke' : 'sandbox.safaricom.co.ke';
  const token = await getAccessToken();
  const shortcode = process.env.DARAJA_SHORT_CODE!;
  const passkey = process.env.DARAJA_PASSKEY!;
  const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0,14);
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
  const callbackUrl = process.env.MPESA_CALLBACK_URL!;

  const payload = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phone,
    PartyB: shortcode,
    PhoneNumber: phone,
    CallBackURL: callbackUrl,
    AccountReference: bookingId,
    TransactionDesc: 'Marwasco Water Tanker Booking',
  };

  const res = await fetch(`https://${env}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
  const json = await res.json();

  await db.collection('payments').add({ bookingId, amount, phone, status: 'pending', createdAt: Date.now(), stk: json });
  return Response.json(json, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}
