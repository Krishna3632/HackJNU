"use client";

import { motion } from "framer-motion";
import { BackgroundBeams } from "@/components/ui/background-beams";

export const FinalCTASection = () => {
  return (
    <section className="relative overflow-hidden bg-black py-32">
      <BackgroundBeams />
      
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-8 text-4xl font-bold text-white sm:text-6xl">
            Stop broadcasting notices.
            <br />
            <span className="bg-linear-to-r from-blue-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Start enforcing action.
            </span>
          </h2>
          
          <p className="mx-auto mb-12 max-w-2xl text-xl text-gray-400">
            Transform your institution&apos;s compliance infrastructure with intelligent
            notice-to-action automation.
          </p>
          
          <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-linear-to-br from-blue-600 to-purple-600 px-10 py-5 text-lg font-semibold text-white shadow-2xl shadow-blue-500/50 transition-all hover:scale-105 hover:shadow-blue-500/70">
            Request Institutional Demo
            <svg
              className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
