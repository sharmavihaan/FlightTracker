'use client';

import React, { useState, useEffect } from 'react';
import { Search, PlaneIcon, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FlightCard from './FlightCard';

export default function FlightSearch() {
  const [query, setQuery] = useState('');
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const fetchFlights = async () => {
      if (query.trim().length < 2) {
        setFlights([]);
        setHasSearched(false);
        return;
      }

      setIsLoading(true);
      try {
        let data = [];

        // First try server API (works when running Next server)
        try {
          const res = await fetch(`/api/flights?flightNumber=${encodeURIComponent(query)}`);
          if (res.ok) {
            data = await res.json();
          } else {
            throw new Error('API returned non-ok');
          }
        } catch (apiErr) {
          // Fallback to static mock JSON for static-exported sites (GitHub Pages)
          try {
            const fallback = await fetch('/mock/flights.json');
            const mock = await fallback.json();

            const q = query.toUpperCase();
            // Exact matches first
            const exact = mock.filter(f => f.flightNumber.toUpperCase() === q);
            if (exact.length) {
              data = exact;
            } else {
              // Partial matches
              const partials = mock.filter(f => f.flightNumber.toUpperCase().includes(q));
              if (partials.length) {
                data = partials.slice(0, 5);
              } else {
                // Deterministic pseudorealistic generator (client-side)
                const airportsList = [];
                mock.forEach(f => {
                  airportsList.push({ city: f.startLocation.city, code: f.startLocation.code, airport: f.startLocation.airport, tz: f.startTimezone || '' });
                  airportsList.push({ city: f.endLocation.city, code: f.endLocation.code, airport: f.endLocation.airport, tz: f.endTimezone || '' });
                });
                const airports = Object.values(airportsList.reduce((acc, a) => { acc[a.code] = a; return acc; }, {}));

                const airlines = {};
                mock.forEach(f => {
                  const prefix = f.flightNumber.match(/^[A-Z]+/)?.[0] || '';
                  airlines[prefix] = f.airline;
                });

                const getHash = (str) => {
                  let hash = 0;
                  for (let i = 0; i < str.length; i++) {
                    hash = (hash << 5) - hash + str.charCodeAt(i);
                    hash |= 0;
                  }
                  return Math.abs(hash);
                };

                const flightNumber = q;
                const hash = getHash(flightNumber);
                const originIdx = hash % airports.length;
                let destIdx = (hash + 7) % airports.length;
                if (originIdx === destIdx) destIdx = (destIdx + 1) % airports.length;

                const origin = airports[originIdx];
                const destination = airports[destIdx];

                const now = new Date();
                const startTime = new Date(now.getTime() + (hash % 48) * 3600000);
                const endTime = new Date(startTime.getTime() + (2 + (hash % 12)) * 3600000);

                const statuses = ['On Time', 'Scheduled', 'Delayed', 'Departed'];
                const status = statuses[hash % statuses.length];

                const airlineName = airlines[flightNumber.match(/^[A-Z]+/)?.[0]] || 'International Airways';

                data = [{
                  id: `gen-${flightNumber}`,
                  flightNumber: flightNumber,
                  airline: airlineName,
                  startTime: startTime.toISOString(),
                  endTime: endTime.toISOString(),
                  startLocation: { city: origin.city, code: origin.code, airport: origin.airport },
                  endLocation: { city: destination.city, code: destination.code, airport: destination.airport },
                  startTimezone: origin.tz,
                  endTimezone: destination.tz,
                  status: status,
                }];
              }
            }
          } catch (fallbackErr) {
            console.error('Fallback fetch failed', fallbackErr);
          }
        }

        setFlights(data);
        setHasSearched(true);
      } catch (error) {
        console.error('Failed to fetch flights:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const debounce = setTimeout(fetchFlights, 500);
    return () => clearTimeout(debounce);
  }, [query]);

  return (
    <div className="w-full max-w-2xl mx-auto pt-10">
      <div className="relative mb-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative group z-20"
        >
          <div className="absolute inset-0 bg-primary/10 blur-3xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700 -z-10" />
          <div 
            className="flex items-center glass rounded-3xl px-6 py-5 shadow-2xl transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary/40 cursor-text"
            onClick={() => document.querySelector('input')?.focus()}
          >
            <Search className="w-6 h-6 text-zinc-500 mr-4 shrink-0" />
            <input
              type="text"
              placeholder="Enter flight number (e.g., AA123)"
              className="bg-transparent border-none outline-none w-full text-xl font-medium placeholder:text-zinc-600 relative z-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Clear search"
              >
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            )}
            {isLoading ? (
              <Loader2 className="w-6 h-6 text-primary animate-spin ml-4" />
            ) : (
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ml-2 group-focus-within:border-primary/30 transition-colors">
                <PlaneIcon className="w-5 h-5 text-primary" />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="space-y-6 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-20 opacity-50"
            >
              <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
              <p className="text-zinc-500 font-medium">Scanning sky frequencies...</p>
            </motion.div>
          ) : flights.length > 0 ? (
            <motion.div layout className="space-y-6">
              {flights.map((flight) => (
                <FlightCard key={flight.id} flight={flight} />
              ))}
            </motion.div>
          ) : hasSearched && query.length >= 2 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass rounded-3xl p-12 text-center border border-white/5"
            >
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-30" />
                <Search className="w-8 h-8 text-zinc-700" />
              </div>
              <h3 className="text-xl font-bold mb-2">Signal Lost</h3>
              <p className="text-zinc-500">We couldn't locate any flights matching "{query}".</p>
            </motion.div>
          ) : !query ? (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse pointer-events-none" />
                <div className="absolute inset-4 rounded-full border border-primary/10 animate-pulse delay-75 pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlaneIcon className="w-16 h-16 text-zinc-800 animate-float" />
                </div>
              </div>
              <p className="text-lg font-medium text-zinc-500">Enter a flight number to begin tracking</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
