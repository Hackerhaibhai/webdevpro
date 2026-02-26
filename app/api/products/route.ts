import { NextResponse } from 'next/server';
import { products } from '@/lib/demo-data';

export async function GET() {
  return NextResponse.json(products);
}
