import { NextRequest } from 'next/server';
import { getDb } from '@/lib/firebaseAdmin';
import { corsHeaders } from '@/lib/cors';

export async function OPTIONS(req: NextRequest) {
  return new Response(null, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}

export async function GET(req: NextRequest) {
  const db = getDb();
  const snap = await db.collection('payments').orderBy('createdAt', 'desc').limit(200).get();
  const payments = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return Response.json({ payments }, { headers: { ...corsHeaders(req.headers.get('origin')) } });
}
