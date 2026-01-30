"use client";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Spotlight } from "@/components/ui/spotlight";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <div className="relative min-h-screen w-full bg-black flex items-center justify-center overflow-hidden">
      <BackgroundBeams />
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <AnimatedGradientText>
            🚀 Revolutionizing University Communications
          </AnimatedGradientText>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          We don&apos;t help universities send information.{" "}
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
            We ensure action happens.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto"
        >
          Transform institutional notices into accountable, deadline-driven{" "}
          <span className="text-blue-400 font-semibold">actions</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-105">
            Request Demo
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-blue-500 hover:bg-blue-500/10 text-blue-400 font-semibold rounded-lg transition-all duration-300">
            See How It Works
          </button>
        </motion.div>
      </div>

      {/* Colorful Hemisphere at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 overflow-hidden pointer-events-none">
        {/* Main hemisphere glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] rounded-[50%] bg-gradient-to-t from-blue-600/30 via-blue-500/20 to-transparent blur-3xl"></div>
        
        {/* Secondary layers for depth */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-[50%] bg-gradient-to-t from-cyan-500/25 via-blue-400/15 to-transparent blur-2xl"></div>
        
        {/* Accent colors */}
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] rounded-[50%] bg-gradient-to-t from-purple-500/20 via-purple-400/10 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] rounded-[50%] bg-gradient-to-t from-pink-500/20 via-pink-400/10 to-transparent blur-3xl"></div>
        
        {/* Subtle top accent */}
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-[50%] bg-gradient-to-t from-blue-400/40 to-transparent blur-xl"></div>
      </div>
    </div>
  );
};