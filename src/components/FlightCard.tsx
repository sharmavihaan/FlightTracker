'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Calendar, Clock, MapPin, Globe } from 'lucide-react';
import { Flight } from '@/app/api/flights/route';

interface FlightCardProps {
  flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusColors = {
    'Scheduled': 'bg-sky-400/20 text-sky-400 border-sky-400/30',
    'On Time': 'bg-emerald-400/20 text-emerald-400 border-emerald-400/30',
    'Delayed': 'bg-amber-400/20 text-amber-400 border-amber-400/30',
    'Departed': 'bg-primary/20 text-primary border-primary/30',
    'Arrived': 'bg-zinc-400/20 text-zinc-400 border-zinc-400/30',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      layout
      whileHover={{ y: -5 }}
      className="glass rounded-3xl p-6 mb-6 overflow-hidden relative group border-l-4 border-l-primary/30 hover:border-l-primary transition-all duration-300"
    >
      {/* Background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Scanning effect */}
      <div className="absolute inset-x-0 h-px bg-primary/20 -top-full group-hover:top-full transition-all duration-[2000ms] ease-linear" />

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-colors"
              whileHover={{ rotate: 15, scale: 1.1 }}
            >
              <Plane className="w-6 h-6 text-primary" />
            </motion.div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">{flight.airline}</h3>
              <p className="text-zinc-500 text-sm font-medium">{flight.flightNumber}</p>
            </div>
          </div>
          <motion.span 
            className={`px-4 py-1.5 rounded-full text-xs font-black border ${statusColors[flight.status]}`}
            whileHover={{ scale: 1.05 }}
          >
            {flight.status.toUpperCase()}
          </motion.span>
        </div>

        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex flex-col">
            <motion.h4 
              className="text-4xl font-black tracking-tighter mb-1 select-none"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {flight.startLocation.code}
            </motion.h4>
            <p className="text-sm font-semibold text-zinc-400">{flight.startLocation.city}</p>
          </div>

          <div className="flex-1 px-8 relative flex flex-col items-center">
            <div className="w-full flex items-center justify-between opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="flex-1 h-px border-t border-dashed border-primary mx-2" />
              <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
            <motion.div 
              className="absolute top-1/2 left-0 w-full flex justify-center -translate-y-1/2"
              initial={{ left: "-10%", opacity: 0 }}
              animate={{ left: "0%", opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            >
              <Plane className="w-5 h-5 text-primary rotate-90" />
            </motion.div>
          </div>

          <div className="flex flex-col items-end text-right">
            <motion.h4 
              className="text-4xl font-black tracking-tighter mb-1 select-none"
              initial={{ x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {flight.endLocation.code}
            </motion.h4>
            <p className="text-sm font-semibold text-zinc-400">{flight.endLocation.city}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-6">
          <div className="space-y-4">
            <motion.div className="flex items-start gap-3" whileHover={{ x: 3 }}>
              <div className="mt-1 p-1 rounded bg-white/5 group-hover:bg-primary/10 transition-colors">
                <Calendar className="w-3.5 h-3.5 text-zinc-500 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-0.5">Departure</p>
                <p className="text-sm font-bold">{formatDate(flight.startTime)}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Clock className="w-3 h-3 text-primary" />
                  <span className="text-sm font-bold">{formatTime(flight.startTime)}</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-4 text-right">
            <motion.div className="flex flex-row-reverse items-start gap-3 text-right" whileHover={{ x: -3 }}>
              <div className="mt-1 p-1 rounded bg-white/5 group-hover:bg-primary/10 transition-colors">
                <Calendar className="w-3.5 h-3.5 text-zinc-500 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-0.5">Arrival</p>
                <p className="text-sm font-bold">{formatDate(flight.endTime)}</p>
                <div className="flex flex-row-reverse items-center gap-1.5 mt-1">
                  <Clock className="w-3 h-3 text-accent" />
                  <span className="text-sm font-bold">{formatTime(flight.endTime)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <motion.div 
            className="bg-white/5 rounded-2xl p-3 flex items-center gap-3 border border-transparent hover:border-white/10 transition-all"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.06)" }}
          >
            <MapPin className="w-4 h-4 text-zinc-500" />
            <div>
              <p className="text-[9px] uppercase font-bold text-zinc-600">Origin</p>
              <p className="text-[11px] font-bold truncate max-w-[120px]">{flight.startLocation.airport}</p>
            </div>
          </motion.div>
          <motion.div 
            className="bg-white/5 rounded-2xl p-3 flex items-center gap-3 border border-transparent hover:border-white/10 transition-all"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.06)" }}
          >
            <MapPin className="w-4 h-4 text-zinc-500" />
            <div>
              <p className="text-[9px] uppercase font-bold text-zinc-600">Destination</p>
              <p className="text-[11px] font-bold truncate max-w-[120px]">{flight.endLocation.airport}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
