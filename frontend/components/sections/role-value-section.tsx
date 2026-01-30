"use client";

import { motion } from "framer-motion";

export const RoleValueSection = () => {
  return (
    <section className="relative bg-linear-to-b from-black via-gray-950 to-black py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-gray-800 bg-linear-to-br from-blue-950/30 to-gray-950 p-10"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="relative">
              <h3 className="mb-6 text-3xl font-bold text-white">Admins</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Full compliance visibility across all departments</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Defaulter tracking with accountability trails</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Zero manual follow-ups or reminder emails</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-gray-800 bg-linear-to-br from-purple-950/30 to-gray-950 p-10"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-purple-600/20 blur-3xl" />
            <div className="relative">
              <h3 className="mb-6 text-3xl font-bold text-white">Students</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Clear, actionable tasks extracted from notices</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Countdown deadlines with priority indicators</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="mr-3 mt-1 h-5 w-5 shrink-0 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>One-click completion with automatic logging</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
