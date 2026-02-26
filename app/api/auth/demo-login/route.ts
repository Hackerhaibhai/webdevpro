import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const role = body.role ?? 'customer';
  const res = NextResponse.json({ ok: true, role });
  res.cookies.set('zappocart-role', role, { path: '/', httpOnly: false });
  return res;
}
