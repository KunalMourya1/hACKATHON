import { NextResponse } from 'next/server';
import { getIdeas } from '@/lib/db';

export async function GET() {
  try {
    const ideas = getIdeas();
    return NextResponse.json({ success: true, ideas });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch ideas' }, { status: 500 });
  }
}
