"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const problems = [
  {
    title: "Notices Ignored",
    description: "Critical information gets lost in email chains and bulletin boards.",
  },
  {
    title: "Deadlines Missed",
    description: "Without structured tracking, compliance windows close unnoticed.",
  },
  {
    title: "No Accountability",
    description: "No way to know who saw what, or who's responsible for action.",
  },
];

export const ProblemSection = () => {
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
            Information isn&apos;t the problem. <span className="text-red-500">Execution is.</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {problems.map((problem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-gray-800 bg-linear-to-b from-gray-900 to-black p-8 transition-all hover:border-gray-700",
              )}
            >
              <div className="absolute inset-0 bg-linear-to-br from-red-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <h3 className="mb-3 text-xl font-bold text-white">{problem.title}</h3>
                <p className="text-gray-400">{problem.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
