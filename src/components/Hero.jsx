import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero({ scrollToForm }) {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  // Parallax values
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section 
      ref={targetRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 bg-black overflow-hidden"
    >
      {/* 1. Background Grid & Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        {/* Centered Glow behind text */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-blue-600 opacity-20 blur-[120px]"></div>
      </div>

      {/* 2. Centered Content Container */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 flex flex-col items-center text-center max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Badge */}
          <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 inline-block">
            Institutional Grade Strategies
          </span>

          <h1 className="text-5xl md:text-8xl font-extrabold leading-tight tracking-tighter text-white">
            Trade <span className="italic text-blue-500">Smart.</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Earn Consistently.
            </span>
          </h1>

          <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mx-auto">
            Master market psychology and institutional-grade strategies. 
            Join <span className="text-white font-semibold underline decoration-blue-500 underline-offset-4">5,000+</span> traders 
            navigating the charts with mathematical precision.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(37,99,235,0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToForm}
              className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white font-bold rounded-xl transition-all"
            >
              Join the us
            </motion.button>

            <motion.button 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              className=" w-full sm:w-auto px-10 py-4 border border-gray-700 text-gray-300 font-semibold rounded-xl backdrop-blur-sm transition-all"
            >
              Watch Analysis
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* 3. Subtle Animated Background Element (The Parallax Sphere) */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]) }}
        className="absolute bottom-[-10%] opacity-30 -z-1"
      >
        <div className="w-[600px] h-[300px] bg-gradient-to-t from-blue-600/40 to-transparent blur-3xl rounded-full" />
      </motion.div>
    </section>
  );
}