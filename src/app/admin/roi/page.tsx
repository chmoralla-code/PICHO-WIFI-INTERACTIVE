'use client';

import { useEffect, useState } from 'react';
import { getRoiMatrix, updateRoiMatrix } from '../actions';

export default function RoiManager() {
  const [matrix, setMatrix] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoiMatrix().then(data => {
      setMatrix(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    await updateRoiMatrix(
      matrix.average_daily_spend,
      matrix.low_traffic_multiplier,
      matrix.mid_traffic_multiplier,
      matrix.high_traffic_multiplier
    );
    alert('ROI Matrix updated successfully!');
  };

  if (loading || !matrix) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">ROI Matrix Engine</h1>
      
      <div className="glass-panel p-6 rounded-2xl max-w-2xl">
        <h2 className="text-xl font-bold mb-4 text-teal">Formula Variables</h2>
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Average Daily Spend per User (₱)</label>
            <input 
              type="number" 
              value={matrix.average_daily_spend}
              onChange={(e) => setMatrix({ ...matrix, average_daily_spend: e.target.value })}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Low Traffic Multiplier</label>
              <input 
                type="number" 
                value={matrix.low_traffic_multiplier}
                onChange={(e) => setMatrix({ ...matrix, low_traffic_multiplier: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Mid Traffic Multiplier</label>
              <input 
                type="number" 
                value={matrix.mid_traffic_multiplier}
                onChange={(e) => setMatrix({ ...matrix, mid_traffic_multiplier: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">High Traffic Multiplier</label>
              <input 
                type="number" 
                value={matrix.high_traffic_multiplier}
                onChange={(e) => setMatrix({ ...matrix, high_traffic_multiplier: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
              />
            </div>
          </div>
          <button 
            onClick={handleSave} 
            className="w-full bg-teal text-obsidian px-6 py-3 rounded-lg font-bold hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all"
          >
            Save Formula
          </button>
        </div>
      </div>
    </div>
  );
}
