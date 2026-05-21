'use client';

import { useEffect, useState } from 'react';
import { getContentBlocks, updateContentBlock } from '../actions';

export default function CopyManager() {
  const [blocks, setBlocks] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getContentBlocks().then(data => {
      setBlocks(data);
      setLoading(false);
    });
  }, []);

  const handleChange = (id: string, value: string) => {
    setBlocks({ ...blocks, [id]: value });
  };

  const handleSave = async (id: string) => {
    await updateContentBlock(id, blocks[id]);
    alert('Saved successfully!');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Live Copy & Asset Manager</h1>
      
      <div className="space-y-8">
        {/* Texts */}
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 text-teal">Marketing Copy</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Hero Title</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={blocks.hero_title || ''} 
                  onChange={(e) => handleChange('hero_title', e.target.value)}
                  className="flex-1 bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                />
                <button onClick={() => handleSave('hero_title')} className="bg-teal text-obsidian px-6 rounded-lg font-bold">Save</button>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Hero Subtitle</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={blocks.hero_subtitle || ''} 
                  onChange={(e) => handleChange('hero_subtitle', e.target.value)}
                  className="flex-1 bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                />
                <button onClick={() => handleSave('hero_subtitle')} className="bg-teal text-obsidian px-6 rounded-lg font-bold">Save</button>
              </div>
            </div>
          </div>
        </div>

        {/* Assets */}
        <div className="glass-panel p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 text-teal">3D Image Asset Pipeline</h2>
          <p className="text-sm text-gray-400 mb-4">Paste image URLs for the 3 sequential scroll states.</p>
          <div className="space-y-4">
            {['asset_cover', 'asset_exploded', 'asset_final'].map((asset) => (
              <div key={asset}>
                <label className="block text-sm text-gray-400 mb-2 capitalize">{asset.replace('_', ' ')} URL</label>
                <div className="flex gap-4">
                  <input 
                    type="text" 
                    value={blocks[asset] || ''} 
                    onChange={(e) => handleChange(asset, e.target.value)}
                    className="flex-1 bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none"
                  />
                  <button onClick={() => handleSave(asset)} className="bg-teal text-obsidian px-6 rounded-lg font-bold">Save</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
