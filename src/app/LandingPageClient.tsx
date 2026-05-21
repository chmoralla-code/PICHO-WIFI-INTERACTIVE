'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function LandingPageClient({ contentBlocks, hardwareTiers, roiMatrix }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Assets
  const assetCover = contentBlocks.asset_cover || "https://via.placeholder.com/800x800.png?text=Cover+Asset";
  const assetExploded = contentBlocks.asset_exploded || "https://via.placeholder.com/800x800.png?text=Exploded+Asset";
  const assetFinal = contentBlocks.asset_final || "https://via.placeholder.com/800x800.png?text=Final+Asset";

  // Transformations for 0% to 30% [The Reveal]
  // Center to Right, Scale Down
  const xTransform = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], ["0%", "25%", "25%", "25%"]);
  const scaleTransform = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  
  // Opacity transitions for images
  const coverOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
  const explodedOpacity = useTransform(scrollYProgress, [0.25, 0.3, 0.6, 0.65], [0, 1, 1, 0]);
  const finalOpacity = useTransform(scrollYProgress, [0.6, 0.65, 1], [0, 1, 1]);

  // Exploded blueprint text opacity (left side)
  const textBlocksOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.65], [0, 1, 1, 0]);
  const textBlocksX = useTransform(scrollYProgress, [0.3, 0.4], ["-50px", "0px"]);

  // ROI Calculator opacity
  const roiOpacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1]);
  const roiY = useTransform(scrollYProgress, [0.65, 0.75], ["50px", "0px"]);

  // ROI state
  const [trafficLevel, setTrafficLevel] = useState('mid');
  const [days, setDays] = useState(30);

  const calculateROI = () => {
    let multiplier = roiMatrix.mid_traffic_multiplier;
    if (trafficLevel === 'low') multiplier = roiMatrix.low_traffic_multiplier;
    if (trafficLevel === 'high') multiplier = roiMatrix.high_traffic_multiplier;
    
    return Number(roiMatrix.average_daily_spend) * Number(multiplier) * days;
  };

  return (
    <div ref={containerRef} className="h-[400vh] relative">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.1)_0%,transparent_50%)]" />

        {/* 3D Asset Container */}
        <motion.div 
          style={{ x: xTransform, scale: scaleTransform }}
          className="relative w-full max-w-2xl h-full flex items-center justify-center pointer-events-none z-10 will-change-transform"
        >
          {/* Cover Asset */}
          <motion.img 
            src={assetCover} 
            alt="PisoWifi Cover" 
            style={{ opacity: coverOpacity }}
            className="absolute max-h-[80vh] object-contain"
          />
          {/* Exploded Asset */}
          <motion.img 
            src={assetExploded} 
            alt="PisoWifi Exploded" 
            style={{ opacity: explodedOpacity }}
            className="absolute max-h-[80vh] object-contain"
          />
          {/* Final Asset */}
          <motion.img 
            src={assetFinal} 
            alt="PisoWifi Final" 
            style={{ opacity: finalOpacity, rotate: 0 }} // Final rotate could be dynamic if needed
            className="absolute max-h-[80vh] object-contain"
          />
        </motion.div>

        {/* 0-30% Hero Text */}
        <motion.div 
          style={{ opacity: coverOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 text-gradient max-w-4xl px-4"
          >
            {contentBlocks.hero_title || 'Premium PisoWifi Vending Machines'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            {contentBlocks.hero_subtitle || 'Award-Winning Design. Unmatched Profitability.'}
          </motion.p>
        </motion.div>

        {/* 31-65% Exploded Blueprint Text (Left Side) */}
        <motion.div 
          style={{ opacity: textBlocksOpacity, x: textBlocksX }}
          className="absolute left-10 md:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-20 w-80 max-w-full"
        >
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal">
            <h3 className="text-2xl font-bold mb-2 text-teal">Industrial Grade Router</h3>
            <p className="text-gray-300 text-sm">Engineered for 24/7 uptime with advanced bandwidth management and load balancing capabilities.</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal delay-100">
            <h3 className="text-2xl font-bold mb-2 text-teal">Dual Coin Acceptor</h3>
            <p className="text-gray-300 text-sm">Anti-jamming technology with 99.9% coin recognition accuracy for continuous revenue flow.</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal delay-200">
            <h3 className="text-2xl font-bold mb-2 text-teal">Thermal Cooling System</h3>
            <p className="text-gray-300 text-sm">Active temperature regulation ensures optimal performance even in direct sunlight.</p>
          </div>
        </motion.div>

        {/* 66-100% ROI Calculator & CRM Form (Left Side) */}
        <motion.div 
          style={{ opacity: roiOpacity, y: roiY }}
          className="absolute left-10 md:left-24 lg:left-32 top-1/2 -translate-y-1/2 z-30 w-[90%] max-w-md pointer-events-auto"
        >
          <div className="glass-panel p-8 rounded-3xl shadow-[0_0_50px_rgba(0,242,254,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal opacity-20 blur-[50px] rounded-full" />
            
            <h2 className="text-3xl font-bold mb-6">Calculate Your Profit</h2>
            
            <div className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Location Traffic</label>
                <div className="flex gap-2 bg-black/50 p-1 rounded-xl">
                  {['low', 'mid', 'high'].map(level => (
                    <button
                      key={level}
                      onClick={() => setTrafficLevel(level)}
                      className={`flex-1 py-2 px-4 rounded-lg capitalize transition-all ${
                        trafficLevel === level 
                          ? 'bg-teal text-obsidian font-bold shadow-[0_0_15px_rgba(0,242,254,0.4)]' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Timeframe: {days} Days</label>
                <input 
                  type="range" 
                  min="1" 
                  max="365" 
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-teal"
                />
              </div>

              <div className="p-4 bg-black/40 rounded-xl border border-white/10 flex flex-col items-center">
                <span className="text-sm text-gray-400 mb-1">Estimated Revenue</span>
                <span className="text-4xl font-black text-teal">
                  ₱{calculateROI().toLocaleString()}
                </span>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-lg font-semibold mb-3">Get Started Today</h3>
                <form 
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    await fetch('/api/leads', {
                      method: 'POST',
                      body: JSON.stringify(Object.fromEntries(formData)),
                      headers: { 'Content-Type': 'application/json' }
                    });
                    alert('Request submitted! We will contact you shortly.');
                    e.currentTarget.reset();
                  }}
                  className="space-y-3"
                >
                  <input type="text" name="client_name" placeholder="Your Name" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none transition-colors" />
                  <input type="text" name="location" placeholder="Installation Location" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none transition-colors" />
                  <select name="package_interest" required className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-teal focus:outline-none transition-colors appearance-none">
                    <option value="" disabled selected>Select Package</option>
                    {hardwareTiers.map((tier: any) => (
                      <option key={tier.id} value={tier.name}>{tier.name} - ₱{Number(tier.price).toLocaleString()}</option>
                    ))}
                  </select>
                  <button type="submit" className="w-full bg-teal text-obsidian font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(0,242,254,0.5)] transition-all">
                    Request Quote
                  </button>
                </form>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
