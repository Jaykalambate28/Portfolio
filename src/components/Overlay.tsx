"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Opacity transforms
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);

  // Parallax Y transforms
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.8], [100, -100]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        
        {/* Section 1 */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center text-center px-4"
        >
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
              Jay Kalambate.
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-gray-300 font-light tracking-wide text-glow">
              Data Scientist & Analyst.
            </p>
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-start px-8 md:px-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-2xl">
            I uncover <span className="text-gray-400">actionable insights</span>.
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-end text-right px-8 md:px-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-2xl">
            Bridging <span className="italic text-gray-400">data</span> <br />
            and decision-making.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
