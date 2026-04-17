// src/app/(dashboard)/layout.tsx
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { STYLES } from "@/styles/styles";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={STYLES.mainGradient}>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
