import { query } from '@/lib/db';
import LandingPageClient from './LandingPageClient';

export default async function Home() {
  const contentRes = await query('SELECT id, content, type FROM content_blocks');
  const hardwareRes = await query('SELECT * FROM hardware_tiers ORDER BY order_index ASC');
  const roiRes = await query("SELECT * FROM roi_matrix WHERE id = 'default'");

  const contentBlocks = contentRes.rows.reduce((acc, row) => {
    acc[row.id] = row.content;
    return acc;
  }, {});

  const hardwareTiers = hardwareRes.rows;
  const roiMatrix = roiRes.rows[0];

  return (
    <main className="min-h-screen bg-obsidian text-white overflow-hidden">
      <LandingPageClient 
        contentBlocks={contentBlocks} 
        hardwareTiers={hardwareTiers} 
        roiMatrix={roiMatrix} 
      />
    </main>
  );
}
