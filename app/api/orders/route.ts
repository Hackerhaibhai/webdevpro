import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([{ id: 'OD1234', status: 'placed', total: 391 }]);
}

export async function POST() {
  return NextResponse.json({ ok: true, orderId: `OD${Math.floor(Math.random() * 10000)}` });
}
