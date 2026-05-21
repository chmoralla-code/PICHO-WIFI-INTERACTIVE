'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

export default function LandingPageClient({ contentBlocks, hardwareTiers, roiMatrix }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Mouse Interactivity
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for mouse movement
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // Rotate based on mouse
  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Background parallax
  const bgX = useTransform(springX, [-0.5, 0.5], ["-20px", "20px"]);
  const bgY = useTransform(springY, [-0.5, 0.5], ["-20px", "20px"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Assets
  const assetCover = contentBlocks.asset_cover || "https://via.placeholder.com/800x800.png?text=Cover+Asset";
  const assetExploded = contentBlocks.asset_exploded || "https://via.placeholder.com/800x800.png?text=Exploded+Asset";
  const assetFinal = contentBlocks.asset_final || "https://via.placeholder.com/800x800.png?text=Final+Asset";

  // Transformations for 0% to 30% [The Reveal]
  const xTransform = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], ["0%", "25%", "25%", "25%"]);
  const scaleTransform = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  
  // Opacity transitions for images
  const coverOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
  const explodedOpacity = useScrollYTransition(scrollYProgress, [0.25, 0.3, 0.6, 0.65]);
  const finalOpacity = useTransform(scrollYProgress, [0.6, 0.65, 1], [0, 1, 1]);

  // Exploded blueprint text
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
    <div ref={containerRef} className="h-[400vh] relative cursor-default">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian">
        
        {/* Background Gradients & Interactive Elements */}
        <motion.div 
          style={{ x: bgX, y: bgY }}
          className="absolute inset-0 opacity-30 pointer-events-none"
        >
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal/10 blur-[120px] rounded-full" />
          
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,242,254,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,254,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        </motion.div>

        {/* 3D Asset Container with Mouse Rotation */}
        <motion.div 
          style={{ 
            x: xTransform, 
            scale: scaleTransform,
            rotateX,
            rotateY,
            perspective: 1000
          }}
          className="relative w-full max-w-2xl h-full flex items-center justify-center pointer-events-none z-10 will-change-transform"
        >
          {/* Cover Asset */}
          <motion.img 
            src={assetCover} 
            alt="PisoWifi Cover" 
            style={{ opacity: coverOpacity }}
            className="absolute max-h-[75vh] object-contain drop-shadow-[0_0_30px_rgba(0,242,254,0.2)]"
          />
          {/* Exploded Asset */}
          <motion.img 
            src={assetExploded} 
            alt="PisoWifi Exploded" 
            style={{ opacity: explodedOpacity }}
            className="absolute max-h-[75vh] object-contain drop-shadow-[0_0_40px_rgba(0,242,254,0.3)]"
          />
          {/* Final Asset */}
          <motion.img 
            src={assetFinal} 
            alt="PisoWifi Final" 
            style={{ opacity: finalOpacity }}
            className="absolute max-h-[75vh] object-contain drop-shadow-[0_0_30px_rgba(0,242,254,0.2)]"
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
            className="text-5xl md:text-8xl font-black text-center mb-6 text-gradient max-w-5xl px-4 tracking-tighter"
          >
            {contentBlocks.hero_title || 'Premium PisoWifi Vending Machines'}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-400 font-light tracking-widest uppercase"
          >
            {contentBlocks.hero_subtitle || 'Award-Winning Design. Unmatched Profitability.'}
          </motion.p>
        </motion.div>

        {/* 31-65% Exploded Blueprint Text (Left Side) */}
        <motion.div 
          style={{ opacity: textBlocksOpacity, x: textBlocksX }}
          className="absolute left-10 md:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-20 w-80 max-w-full"
        >
          {[
            { title: "Industrial Grade Router", desc: "Engineered for 24/7 uptime with advanced bandwidth management." },
            { title: "Dual Coin Acceptor", desc: "Anti-jamming technology with 99.9% recognition accuracy." },
            { title: "Thermal Cooling System", desc: "Active temperature regulation for peak performance." }
          ].map((item, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal shadow-xl backdrop-blur-xl">
              <h3 className="text-2xl font-bold mb-2 text-teal">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* 66-100% ROI Calculator & CRM Form */}
        <motion.div 
          style={{ opacity: roiOpacity, y: roiY }}
          className="absolute left-10 md:left-24 lg:left-32 top-1/2 -translate-y-1/2 z-30 w-[90%] max-w-md pointer-events-auto"
        >
          <div className="glass-panel p-8 rounded-3xl shadow-[0_0_50px_rgba(0,242,254,0.15)] relative overflow-hidden backdrop-blur-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal opacity-10 blur-[50px] rounded-full" />
            
            <h2 className="text-3xl font-bold mb-6 tracking-tight">Calculate Your Profit</h2>
            
            <div className="space-y-6 relative z-10">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Location Traffic</label>
                <div className="flex gap-2 bg-black/40 p-1.5 rounded-xl border border-white/5">
                  {['low', 'mid', 'high'].map(level => (
                    <button
                      key={level}
                      onClick={() => setTrafficLevel(level)}
                      className={`flex-1 py-2 px-4 rounded-lg capitalize transition-all duration-300 ${
                        trafficLevel === level 
                          ? 'bg-teal text-obsidian font-bold shadow-[0_0_20px_rgba(0,242,254,0.3)]' 
                          : 'text-gray-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Timeframe</label>
                  <span className="text-teal font-bold">{days} Days</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="365" 
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal"
                />
              </div>

              <div className="p-6 bg-black/50 rounded-2xl border border-teal/20 flex flex-col items-center shadow-inner">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Estimated Revenue</span>
                <span className="text-5xl font-black text-teal drop-shadow-[0_0_15px_rgba(0,242,254,0.3)]">
                  ₱{calculateROI().toLocaleString()}
                </span>
              </div>

              <div className="pt-6 border-t border-white/10">
                <h3 className="text-lg font-bold mb-4">Request Your Unit</h3>
                <form 
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    await fetch('/api/leads', {
                      method: 'POST',
                      body: JSON.stringify(Object.fromEntries(formData)),
                      headers: { 'Content-Type': 'application/json' }
                    });
                    alert('Success! Our team will contact you soon.');
                    e.currentTarget.reset();
                  }}
                  className="space-y-3"
                >
                  <input type="text" name="client_name" placeholder="Full Name" required className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-white focus:border-teal focus:ring-1 focus:ring-teal/50 focus:outline-none transition-all placeholder:text-gray-600" />
                  <input type="text" name="location" placeholder="City / Province" required className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-white focus:border-teal focus:ring-1 focus:ring-teal/50 focus:outline-none transition-all placeholder:text-gray-600" />
                  <select name="package_interest" required className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-white focus:border-teal focus:outline-none transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected className="bg-obsidian">Select Tier</option>
                    {hardwareTiers.map((tier: any) => (
                      <option key={tier.id} value={tier.name} className="bg-obsidian">{tier.name} - ₱{Number(tier.price).toLocaleString()}</option>
                    ))}
                  </select>
                  <button type="submit" className="w-full bg-teal text-obsidian font-black py-4 rounded-xl hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                    GET FREE QUOTE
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

// Helper hook for staggered opacity transitions
function useScrollYTransition(progress: any, range: [number, number, number, number]) {
  return useTransform(progress, range, [0, 1, 1, 0]);
}
