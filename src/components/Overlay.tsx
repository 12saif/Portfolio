"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1: Left side (0% to 25%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
  const display1 = useTransform(scrollYProgress, (v) => (v < 0.25 ? "flex" : "none"));
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

  // Section 2: Right side (25% to 55%)
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.5, 0.55], [0, 1, 1, 0]);
  const display2 = useTransform(scrollYProgress, (v) => (v >= 0.25 && v < 0.55 ? "flex" : "none"));
  const y2 = useTransform(scrollYProgress, [0.25, 0.55], [50, -50]);

  // Section 3: Left side (55% to 85%)
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.8, 0.85], [0, 1, 1, 0]);
  const display3 = useTransform(scrollYProgress, (v) => (v >= 0.55 ? "flex" : "none"));
  const y3 = useTransform(scrollYProgress, [0.55, 0.85], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none h-screen w-full">
      {/* Section 1 */}
      <motion.div
        style={{ display: display1, opacity: opacity1, y: y1 }}
        className="absolute inset-y-0 left-0 w-full md:w-1/2 flex-col justify-center text-left px-8 md:px-24"
      >
        <div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-4">
            MD SAIF
          </h1>
          <p className="text-xl md:text-3xl text-neutral-400 tracking-wide font-light">
            Lead Front-End Developer
          </p>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ display: display2, opacity: opacity2, y: y2 }}
        className="absolute inset-y-0 right-0 w-full md:w-1/2 flex-col justify-center text-left px-8 md:px-24"
      >
        <div>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            I build digital <br/><span className="text-emerald-400">experiences.</span>
          </h2>
          <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed font-light">
            Specializing in React.js and React Native to craft seamless, high-performance web and mobile applications.
          </p>
        </div>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ display: display3, opacity: opacity3, y: y3 }}
        className="absolute inset-y-0 left-0 w-full md:w-1/2 flex-col justify-center text-left px-8 md:px-24"
      >
        <div>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Bridging design and <br/><span className="text-indigo-400">engineering.</span>
          </h2>
          <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed font-light">
            Dedicated to modern web technologies, responsive design, and intuitive user interfaces.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
