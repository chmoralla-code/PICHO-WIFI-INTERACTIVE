'use server';

import { query } from '@/lib/db';
import { revalidatePath } from 'next/cache';

// Content Blocks
export async function getContentBlocks() {
  const res = await query('SELECT * FROM content_blocks');
  return res.rows.reduce((acc, row) => {
    acc[row.id] = row.content;
    return acc;
  }, {});
}

export async function updateContentBlock(id: string, content: string) {
  await query('UPDATE content_blocks SET content = $1 WHERE id = $2', [JSON.stringify(content), id]);
  revalidatePath('/');
}

// Hardware Tiers
export async function getHardwareTiers() {
  const res = await query('SELECT * FROM hardware_tiers ORDER BY order_index ASC');
  return res.rows;
}

export async function updateHardwareTier(id: string, name: string, price: number, description: string) {
  await query('UPDATE hardware_tiers SET name = $1, price = $2, description = $3 WHERE id = $4', [name, price, description, id]);
  revalidatePath('/');
  revalidatePath('/admin/pricing');
}

// ROI Matrix
export async function getRoiMatrix() {
  const res = await query("SELECT * FROM roi_matrix WHERE id = 'default'");
  return res.rows[0];
}

export async function updateRoiMatrix(avgSpend: number, low: number, mid: number, high: number) {
  await query(
    "UPDATE roi_matrix SET average_daily_spend = $1, low_traffic_multiplier = $2, mid_traffic_multiplier = $3, high_traffic_multiplier = $4 WHERE id = 'default'",
    [avgSpend, low, mid, high]
  );
  revalidatePath('/');
  revalidatePath('/admin/roi');
}

// CRM Leads
export async function getLeads() {
  const res = await query('SELECT * FROM crm_leads ORDER BY created_at DESC');
  return res.rows;
}

export async function updateLeadStatus(id: string, status: string) {
  await query('UPDATE crm_leads SET status = $1 WHERE id = $2', [status, id]);
  revalidatePath('/admin/leads');
}
