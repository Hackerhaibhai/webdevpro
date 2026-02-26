import { NextResponse } from 'next/server';
import { vendors } from '@/lib/demo-data';

export async function GET() {
  return NextResponse.json(vendors);
}
