"use client";

import { motion } from "framer-motion";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

const steps = [
  {
    title: "Information",
    description: "PDF notices uploaded and parsed automatically",
  },
  {
    title: "Action",
    description: "AI extracts tasks, deadlines, and assigns owners",
  },
  {
    title: "Completion Tracking",
    description: "Real-time monitoring with breach detection",
  },
];

export const CoreIdeaSection = () => {
  return (
    <section className="relative bg-linear-to-b from-black via-gray-950 to-black py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="relative"
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm transition-all hover:border-blue-500/50 lg:w-72">
                    <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-purple-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-purple-600 text-xl font-bold text-white">
                        {idx + 1}
                      </div>
                      <h3 className="mb-2 text-2xl font-bold text-white">
                        {idx === 1 ? (
                          <AnimatedGradientText>{step.title}</AnimatedGradientText>
                        ) : (
                          step.title
                        )}
                      </h3>
                      <p className="text-sm text-gray-400">{step.description}</p>
                    </div>
                  </div>
                </motion.div>

                {idx < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.2 + 0.3 }}
                    className="hidden lg:block"
                  >
                    <svg
                      className="h-8 w-16 text-blue-500"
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
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
