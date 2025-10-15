import { NextRequest } from 'next/server';
import { getDb } from '@/lib/firebaseAdmin';
import { corsHeaders } from '@/lib/cors';

export async function OPTIONS(req: NextRequest) {
  return new Response(null, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const db = getDb();
  const body = await req.json();
  const { status } = body as { status?: string };
  if (!status) return new Response('Missing status', { status: 400 });
  await db.collection('bookings').doc(params.id).update({ status });
  return Response.json({ ok: true }, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}
