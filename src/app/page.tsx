// src/app/page.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { STYLES } from "@/styles/styles";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Cpu } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className={STYLES.mainGradient + " flex flex-col items-center justify-center p-6 text-center overflow-hidden"}>
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>The era of premium management is here</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
          PRAGASH <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">CORE</span>
        </h1>
        
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The most advanced employee and event management system designed for speed, security, and absolute elegance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/login">
            <Button size="lg" className="h-14 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-lg font-bold shadow-2xl shadow-indigo-600/30 gap-2 group transition-all">
              Enter Workspace
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="h-14 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-lg font-semibold transition-all">
            Learn More
          </Button>
        </div>
      </motion.div>

      {/* Features Row */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-5xl"
      >
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-left">
          <div className="p-3 bg-indigo-500/10 rounded-2xl w-fit mb-4">
            <Shield className="w-6 h-6 text-indigo-400" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Secure by Design</h3>
          <p className="text-slate-500 text-sm">Enterprise-grade security for your employee data and organizational events.</p>
        </div>
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-left">
          <div className="p-3 bg-purple-500/10 rounded-2xl w-fit mb-4">
            <Cpu className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Real-time Sync</h3>
          <p className="text-slate-500 text-sm">Experience seamless data synchronization across all management portals.</p>
        </div>
        <div className="p-6 rounded-2xl border-white/20 border-2 bg-indigo-500/5 text-left transform scale-105 shadow-2xl shadow-indigo-500/10">
           <div className="p-3 bg-indigo-500 rounded-2xl w-fit mb-4">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Modular Core</h3>
          <p className="text-slate-300 text-sm">Built with a state-of-the-art modular structure for maximum extensibility.</p>
        </div>
      </motion.div>
    </div>
  );
}
