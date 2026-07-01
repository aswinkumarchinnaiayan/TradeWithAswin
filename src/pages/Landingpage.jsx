import { motion, useScroll, useSpring } from "framer-motion";
import Hero from "../components/Hero";
import FormSection from "../components/FormSection";

export default function LandingPage() {
  // 1. Smooth Progress Bar Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollToForm = () => {
    const element = document.getElementById("form-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="text-white bg-black selection:bg-blue-500/30">
      {/* 2. Top Progress Bar (Modern Touch) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* 3. Hero Section */}
      <Hero scrollToForm={scrollToForm} />

      {/* 4. Elegant Section Divider */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 blur-[2px]" />
      </div>

      {/* 5. Form Section */}
      <FormSection />

      {/* 6. Simple Footer */}
      <footer className="py-10 text-center border-t border-white/5 bg-[#050505]">
        <p className="text-gray-600 text-sm italic">
          &copy; {new Date().getFullYear()} Trading Alpha. All institutional rights reserved.
        </p>
      </footer>
    </div>
  );
}