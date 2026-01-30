"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "PDF → Structured Tasks",
    description: "Automatic extraction of actionable items from unstructured documents.",
  },
  {
    title: "AI-Extracted Deadlines & Owners",
    description: "Intelligent parsing assigns responsibility and timeline automatically.",
  },
  {
    title: "Real-Time Compliance Dashboard",
    description: "Executive view of all pending, completed, and breached obligations.",
  },
  {
    title: "Automated Reminders & Breach Detection",
    description: "Proactive alerts before deadlines and immediate flagging of violations.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="relative bg-black py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-5xl">
            Core Features
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-gray-800 bg-linear-to-br from-gray-900 via-gray-900 to-gray-950 p-8 transition-all hover:border-blue-500/50",
              )}
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-600/5 via-purple-600/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
              <div className="absolute right-4 top-4 h-20 w-20 rounded-full bg-linear-to-br from-blue-600/20 to-purple-600/20 blur-2xl transition-all group-hover:scale-150" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
