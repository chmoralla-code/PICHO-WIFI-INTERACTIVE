'use client';

import { useEffect, useState } from 'react';
import { getHardwareTiers, updateHardwareTier } from '../actions';

export default function PricingManager() {
  const [tiers, setTiers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHardwareTiers().then(data => {
      setTiers(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async (tier: any) => {
    await updateHardwareTier(tier.id, tier.name, tier.price, tier.description);
    alert('Tier updated successfully!');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Global Pricing & Package Configurator</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {tiers.map((tier, index) => (
          <div key={tier.id} className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4 text-teal">Tier {index + 1}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Package Name</label>
                <input 
                  type="text" 
                  value={tier.name}
                  onChange={(e) => {
                    const newTiers = [...tiers];
                    newTiers[index].name = e.target.value;
                    setTiers(newTiers);
                  }}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Price (₱)</label>
                <input 
                  type="number" 
                  value={tier.price}
                  onChange={(e) => {
                    const newTiers = [...tiers];
                    newTiers[index].price = e.target.value;
                    setTiers(newTiers);
                  }}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Description</label>
                <textarea 
                  value={tier.description}
                  onChange={(e) => {
                    const newTiers = [...tiers];
                    newTiers[index].description = e.target.value;
                    setTiers(newTiers);
                  }}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                  rows={3}
                />
              </div>
              <button 
                onClick={() => handleSave(tier)} 
                className="w-full bg-teal text-obsidian px-6 py-3 rounded-lg font-bold hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all"
              >
                Save Package
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
