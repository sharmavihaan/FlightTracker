'use client';

import Link from "next/link";
import FlightSearch from "@/components/FlightSearch";
import { Plane, Globe, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="relative min-h-screen">
      <div className="gradient-bg">
        <div className="scanline" />
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12">
        <motion.div 
          className="max-w-7xl mx-auto flex justify-between items-center"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2">
            <motion.div 
              className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.5)] cursor-pointer"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Plane className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-xl font-black tracking-tighter">FLIGHT<span className="text-primary tracking-widest ml-0.5">X</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-zinc-500">
            <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ y: -2 }}>Explorer</motion.a>
            <Link href="/map" legacyBehavior>
              <motion.a className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer" whileHover={{ y: -2 }}>
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                Live Map
              </motion.a>
            </Link>
            <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ y: -2 }}>Alerts</motion.a>
          </div>

          <motion.button 
            className="px-5 py-2.5 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors text-xs font-black uppercase tracking-widest border border-primary/20 hover:border-primary/40 text-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Account
          </motion.button>
        </motion.div>
      </nav>

      <main className="relative z-10 pt-32 pb-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
          
          {/* Left Column: Hero Content */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 w-fit bg-white/5 backdrop-blur-xl group cursor-pointer overflow-hidden relative">
              <Zap className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">v2.0 Real-time Tracking</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              Navigate the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">skies</span> with precision.
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-zinc-500 font-medium mb-12 max-w-md">
              The elite standard in global aviation tracking. Experience real-time data flow in a high-fidelity environment designed for professionals.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6 opacity-60">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-zinc-400" />
                <span className="text-sm font-bold">Global Coverage</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-zinc-400" />
                <span className="text-sm font-bold">Verified Data</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Search Tool */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <FlightSearch />
          </motion.div>
        </div>

        {/* New Scrolling Section: Stats & Features */}
        <section className="max-w-7xl mx-auto pt-20 border-t border-white/5">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Worldwide Tracking</h2>
              <p className="text-zinc-500 font-medium">Over 200,000 flights tracked daily across all major continents and oceanic regions.</p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Zero-latency API</h2>
              <p className="text-zinc-500 font-medium">Proprietary data synchronization protocols ensure sub-millisecond updates for all users.</p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Secure Protocols</h2>
              <p className="text-zinc-500 font-medium">Enterprise-grade encryption for all travel data, ensuring privacy for our professional clients.</p>
            </div>
          </motion.div>

          <motion.div 
            className="mt-32 glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Ready for Departure?</h2>
              <p className="text-xl text-zinc-400 font-medium mb-10 max-w-2xl">Join thousands of travelers who rely on FLIGHTX for the most accurate flight data on the planet.</p>
              <button className="px-10 py-4 rounded-2xl bg-primary text-white font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_40px_rgba(239,68,68,0.3)] hover:shadow-primary/50">
                Get Started Now
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer / Stats */}
      <footer className="relative z-10 px-6 py-12 border-t border-white/5 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-tighter">FLIGHT<span className="text-primary tracking-widest ml-0.5">X</span></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] ml-4 pt-1">© 2026 Flight systems</span>
          </div>
          <div className="flex gap-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Latency: <span className="text-primary">12ms</span>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Status: <span className="text-emerald-500">Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
