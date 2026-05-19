'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Plane, ChevronLeft, Radio, Settings, Activity, Target } from "lucide-react";
import Link from 'next/link';

// Calculated coordinate mapping for a professional Mercator/Robinson projection (1000x500)
const airportCoords: Record<string, { x: number, y: number }> = {
  'JFK': { x: 295, y: 137 },
  'LAX': { x: 171, y: 155 },
  'LHR': { x: 498, y: 107 },
  'DEL': { x: 713, y: 170 },
  'BOM': { x: 702, y: 197 },
  'DXB': { x: 653, y: 180 },
  'HND': { x: 887, y: 151 },
  'SYD': { x: 919, y: 344 },
  'SIN': { x: 788, y: 246 },
  'ATL': { x: 265, y: 154 },
  'SFO': { x: 165, y: 150 },
  'ORD': { x: 255, y: 130 },
  'CDG': { x: 505, y: 110 },
  'FRA': { x: 515, y: 105 },
};

interface FlightData {
  id: string;
  flightNumber: string;
  airline: string;
  startLocation: { code: string; city: string };
  endLocation: { code: string; city: string };
  startTime: string;
  endTime: string;
  status: string;
}

export default function MapPage() {
  const [flights, setFlights] = useState<FlightData[]>([]);
  const [hoveredFlight, setHoveredFlight] = useState<FlightData | null>(null);

  useEffect(() => {
    const fetchAllFlights = () => {
      const mockSignals: FlightData[] = [
        { id: '1', flightNumber: 'AA123', airline: 'American Airlines', startLocation: { code: 'JFK', city: 'New York' }, endLocation: { code: 'LAX', city: 'Los Angeles' }, startTime: '2026-03-19T08:00:00', endTime: '2026-03-19T10:30:00', status: 'Departed' },
        { id: '2', flightNumber: 'UA789', airline: 'United Airlines', startLocation: { code: 'ORD', city: 'Chicago' }, endLocation: { code: 'LHR', city: 'London' }, startTime: '2026-03-19T10:00:00', endTime: '2026-03-19T21:00:00', status: 'On Time' },
        { id: '3', flightNumber: 'AI101', airline: 'Air India', startLocation: { code: 'DEL', city: 'Delhi' }, endLocation: { code: 'LHR', city: 'London' }, startTime: '2026-03-18T22:30:00', endTime: '2026-03-19T05:45:00', status: 'Arrived' },
        { id: '4', flightNumber: 'EK501', airline: 'Emirates', startLocation: { code: 'BOM', city: 'Mumbai' }, endLocation: { code: 'DXB', city: 'Dubai' }, startTime: '2026-03-19T04:30:00', endTime: '2026-03-19T08:15:00', status: 'Scheduled' },
        { id: '5', flightNumber: 'BA101', airline: 'British Airways', startLocation: { code: 'LHR', city: 'London' }, endLocation: { code: 'CDG', city: 'Paris' }, startTime: '2026-03-19T22:30:00', endTime: '2026-03-20T00:45:00', status: 'Scheduled' },
        { id: '6', flightNumber: 'SQ25', airline: 'Singapore Airlines', startLocation: { code: 'SIN', city: 'Singapore' }, endLocation: { code: 'JFK', city: 'New York' }, startTime: '2026-03-19T12:00:00', endTime: '2026-03-20T06:00:00', status: 'On Time' },
        { id: '7', flightNumber: 'QF1', airline: 'Qantas', startLocation: { code: 'SYD', city: 'Sydney' }, endLocation: { code: 'DXB', city: 'Dubai' }, startTime: '2026-03-19T14:00:00', endTime: '2026-03-20T00:30:00', status: 'On Time' },
      ];
      setFlights(mockSignals);
    };
    fetchAllFlights();
  }, []);

  return (
    <div className="relative h-screen w-full bg-[#050101] overflow-hidden flex flex-col font-sans">
      {/* Radar Scan Effect Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden origin-center opacity-[0.15]">
        <motion.div 
          className="w-[200%] h-[200%] absolute top-[-50%] left-[-50%] bg-gradient-to-tr from-primary/0 via-primary/10 to-primary/30 rotate-[225deg]"
          animate={{ rotate: [225, 585] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Main Signal Display */}
      <div className="flex-1 relative flex items-center justify-center p-4">
        <motion.div 
          className="relative w-full max-w-7xl aspect-[2/1] rounded-[3rem] overflow-hidden border border-primary/20 bg-black/40 shadow-[0_0_120px_rgba(239,68,68,0.1)]"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* High-Fidelity Radar Background Image */}
          <img 
            src="/radar_world.png" 
            alt="Global Radar Feed" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen brightness-75 contrast-125"
          />

          {/* SVG Data Overlay */}
          <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full z-20 pointer-events-auto">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(239, 68, 68, 0)" />
                <stop offset="50%" stopColor="rgba(239, 68, 68, 0.4)" />
                <stop offset="100%" stopColor="rgba(239, 68, 68, 0.2)" />
              </linearGradient>
            </defs>

            {/* Flight Paths */}
            {flights.map((flight) => {
              const start = airportCoords[flight.startLocation.code];
              const end = airportCoords[flight.endLocation.code];
              if (!start || !end) return null;

              const isHovered = hoveredFlight?.id === flight.id;
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2 - Math.abs(start.x - end.x) * 0.12;

              return (
                <g key={flight.id} onMouseEnter={() => setHoveredFlight(flight)} onMouseLeave={() => setHoveredFlight(null)} className="cursor-pointer">
                  <motion.path 
                    d={`M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`}
                    fill="none"
                    stroke={isHovered ? "var(--primary)" : "rgba(239, 68, 68, 0.3)"}
                    strokeWidth={isHovered ? 2.5 : 1.2}
                    strokeDasharray={isHovered ? "0" : "6 4"}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Real-time Indicator (Airplane) */}
                  <motion.circle r="3" fill="var(--primary)" style={{ filter: "url(#glow)" }}>
                    <animateMotion
                      dur="15s"
                      repeatCount="indefinite"
                      path={`M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`}
                    />
                  </motion.circle>
                </g>
              );
            })}

            {/* Airport Signals */}
            {Object.entries(airportCoords).map(([code, { x, y }]) => (
              <g key={code}>
                <circle cx={x} cy={y} r="2.5" fill="var(--primary)" className="opacity-70" />
                <motion.circle 
                  cx={x} cy={y} r="10" stroke="var(--primary)" strokeWidth="0.5" fill="none"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                />
                <text x={x + 12} y={y + 5} fill="rgba(255,255,255,0.8)" fontSize="10" className="font-black pointer-events-none select-none tracking-tighter uppercase drop-shadow-md">
                  {code}
                </text>
              </g>
            ))}
          </svg>
          
          {/* HUD Overlays */}
          <div className="absolute top-10 left-10 flex flex-col gap-4 pointer-events-none z-30">
            <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-black/70 backdrop-blur-2xl border border-white/10 shadow-2xl">
              <div className="relative">
                <Activity className="w-5 h-5 text-primary animate-pulse" />
                <div className="absolute inset-0 bg-primary/20 blur-lg animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">Orbital Feed [Alpha]</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Latency: 12ms | Encryption: 256-AES</span>
              </div>
            </div>
            
            <AnimatePresence>
              {hoveredFlight && (
                <motion.div 
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -30, scale: 0.9 }}
                  className="px-8 py-7 rounded-[2.5rem] bg-black/90 backdrop-blur-3xl border border-primary/30 shadow-[0_0_80px_rgba(239,68,68,0.4)] min-w-[300px]"
                >
                   <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 shadow-inner">
                      <Plane className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest">Intercept</span>
                      <span className="text-[10px] font-bold text-zinc-500">#{hoveredFlight.id.padStart(5, '0')}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white leading-none tracking-tighter mb-2">{hoveredFlight.airline}</h3>
                  <p className="text-primary font-black text-lg mb-6 tracking-[0.2em] uppercase">{hoveredFlight.flightNumber}</p>
                  
                  <div className="flex items-center justify-between py-6 border-y border-white/10">
                    <div className="text-center">
                      <p className="text-[9px] uppercase font-bold text-zinc-500 mb-1">Origin</p>
                      <p className="text-xl font-black text-white tracking-widest">{hoveredFlight.startLocation.code}</p>
                    </div>
                    <div className="h-px w-12 bg-primary/30 relative">
                       <div className="absolute inset-0 bg-primary/20 blur-md" />
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] uppercase font-bold text-zinc-500 mb-1">Dest</p>
                      <p className="text-xl font-black text-white tracking-widest">{hoveredFlight.endLocation.code}</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-between items-center text-[10px] font-black uppercase text-zinc-400">
                     <div className="flex gap-4">
                        <span>Alt: <span className="text-white">36,000 FT</span></span>
                        <span>Spd: <span className="text-white">515 KTS</span></span>
                     </div>
                     <span className="text-primary animate-pulse">Live</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="absolute top-10 right-10 pointer-events-none z-30">
            <div className="flex items-center gap-5 px-6 py-4 rounded-2xl bg-black/70 backdrop-blur-2xl border border-white/10">
              <Target className="w-5 h-5 text-zinc-600" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Signal Matrix</span>
                <span className="text-2xl font-black text-white leading-none mt-1">{flights.length} <span className="text-sm text-primary">Tracks</span></span>
              </div>
            </div>
          </div>

          {/* Scrolling HUD Text */}
          <div className="absolute bottom-10 left-10 pointer-events-none z-30 flex flex-col gap-1">
             <div className="text-[8px] font-mono text-primary/40 uppercase tracking-widest">
                [SYS_LOG] INITIALIZING_GLOBAL_TRACKING_MODULE...
             </div>
             <div className="text-[8px] font-mono text-primary/40 uppercase tracking-widest">
                [SYS_LOG] RELAY_STATION_BETA_CONNECTED_TO_ORBITAL_PATH.
             </div>
          </div>
          
          <div className="absolute inset-0 pointer-events-none z-40">
            <motion.div 
              className="w-full h-[4px] bg-gradient-to-r from-transparent via-primary/20 to-transparent absolute top-0"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>

      {/* Control Panels */}
      <div className="h-32 bg-zinc-950 border-t border-white/5 relative z-50 flex items-center px-12 gap-12 overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <Link href="/" className="flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105 group">
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-500 shadow-xl">
            <ChevronLeft className="w-7 h-7 text-zinc-500 group-hover:text-primary transition-colors" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-primary transition-colors">Return Home</span>
        </Link>
        <div className="h-10 w-px bg-white/10" />
        <div className="flex-1 flex items-center gap-16 relative z-10">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-700">Filter Signal Class</span>
            <div className="flex gap-6">
              <button className="text-xs font-black text-primary px-6 py-3 rounded-xl bg-primary/10 border border-primary/40 shadow-[0_0_20px_rgba(239,68,68,0.2)] uppercase tracking-widest">Commercial</button>
              <button className="text-xs font-black text-zinc-600 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all uppercase tracking-widest">Cargo</button>
              <button className="text-xs font-black text-zinc-600 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all uppercase tracking-widest">Military</button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-700">Signal Clarity</span>
            <div className="h-2 w-56 rounded-full bg-zinc-900 border border-white/5 relative overflow-hidden shadow-inner">
               <motion.div 
                className="absolute inset-y-0 left-0 bg-primary shadow-[0_0_25px_rgba(239,68,68,0.8)]"
                initial={{ width: "0%" }}
                animate={{ width: "88%" }}
                transition={{ duration: 3, ease: "easeOut" }}
               />
            </div>
          </div>
        </div>
        <div className="flex gap-6 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center cursor-pointer border border-white/10 hover:border-primary/40 hover:bg-white/[0.08] transition-all shadow-xl">
            <Radio className="w-6 h-6 text-zinc-500" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center cursor-pointer border border-white/10 hover:border-primary/40 hover:bg-white/[0.08] transition-all shadow-xl">
            <Settings className="w-6 h-6 text-zinc-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
