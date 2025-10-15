import { NextRequest } from 'next/server';
import { getDb } from '@/lib/firebaseAdmin';
import { corsHeaders } from '@/lib/cors';

export async function OPTIONS(req: NextRequest) {
  return new Response(null, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}

export async function GET(req: NextRequest) {
  const db = getDb();
  const date = new URL(req.url).searchParams.get('date');
  const ref = db.collection('bookings');
  const snap = date ? await ref.where('date', '==', date).get() : await ref.orderBy('createdAt', 'desc').limit(200).get();
  const bookings = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return Response.json({ bookings }, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}

export async function POST(req: NextRequest) {
  const db = getDb();
  const body = await req.json();
  const { userId, name, phone, date, timeSlot } = body;
  if (!userId || !date || !timeSlot) return new Response('Missing fields', { status: 400 });

  const slots = ['08:00','10:00','12:00','14:00','16:00','18:00'];
  if (!slots.includes(timeSlot)) return new Response('Invalid slot', { status: 400 });

  const existing = await db.collection('bookings').where('date','==',date).where('timeSlot','==',timeSlot).get();
  if (!existing.empty) return new Response('Slot already booked', { status: 409 });

  const doc = await db.collection('bookings').add({ userId, name, phone, date, timeSlot, status: 'pending', createdAt: Date.now() });
  return Response.json({ id: doc.id });
}
