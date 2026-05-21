import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { client_name, location, package_interest } = body;

    await query(
      'INSERT INTO crm_leads (client_name, location, package_interest) VALUES ($1, $2, $3)',
      [client_name, location, package_interest]
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error inserting lead:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
