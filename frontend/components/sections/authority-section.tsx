"use client";

import { motion } from "framer-motion";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

export const AuthoritySection = () => {
  return (
    <section className="relative bg-black py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="mb-8 text-3xl font-bold text-white sm:text-5xl">
            Built for <AnimatedGradientText>accountability</AnimatedGradientText>, not announcements.
          </h2>
          
          <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-gray-400">
            <p>
              Notice-to-Action isn&apos;t a bulletin board. It&apos;s an enforcement platform that turns
              institutional communications into verifiable, tracked obligations.
            </p>
            <p>
              Every notice becomes a chain of ownership. Every deadline is monitored. Every
              breach is logged. This is how institutions ensure{" "}
              <span className="font-semibold text-white">compliance</span>, not just
              communication.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
