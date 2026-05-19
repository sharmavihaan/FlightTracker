import { NextResponse } from 'next/server';

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  startTime: string;
  endTime: string;
  startLocation: {
    city: string;
    code: string;
    airport: string;
  };
  endLocation: {
    city: string;
    code: string;
    airport: string;
  };
  startTimezone: string;
  endTimezone: string;
  status: 'Scheduled' | 'On Time' | 'Delayed' | 'Departed' | 'Arrived';
}

const mockFlights: Flight[] = [
  {
    id: '1',
    flightNumber: 'AA123',
    airline: 'American Airlines',
    startTime: '2026-03-18T08:00:00',
    endTime: '2026-03-18T10:30:00',
    startLocation: { city: 'New York', code: 'JFK', airport: 'John F. Kennedy' },
    endLocation: { city: 'Los Angeles', code: 'LAX', airport: 'Los Angeles International' },
    startTimezone: 'EDT (UTC-4)',
    endTimezone: 'PDT (UTC-7)',
    status: 'On Time',
  },
  {
    id: '2',
    flightNumber: 'DL456',
    airline: 'Delta Air Lines',
    startTime: '2026-03-18T14:15:00',
    endTime: '2026-03-18T17:45:00',
    startLocation: { city: 'Atlanta', code: 'ATL', airport: 'Hartsfield-Jackson' },
    endLocation: { city: 'San Francisco', code: 'SFO', airport: 'San Francisco Intl' },
    startTimezone: 'EDT (UTC-4)',
    endTimezone: 'PDT (UTC-7)',
    status: 'Scheduled',
  },
  {
    id: '3',
    flightNumber: 'UA789',
    airline: 'United Airlines',
    startTime: '2026-03-19T10:00:00',
    endTime: '2026-03-19T21:00:00',
    startLocation: { city: 'Chicago', code: 'ORD', airport: 'O\'Hare International' },
    endLocation: { city: 'London', code: 'LHR', airport: 'Heathrow Airport' },
    startTimezone: 'CDT (UTC-5)',
    endTimezone: 'BST (UTC+1)',
    status: 'On Time',
  },
  {
    id: '4',
    flightNumber: 'BA101',
    airline: 'British Airways',
    startTime: '2026-03-19T22:30:00',
    endTime: '2026-03-20T06:45:00',
    startLocation: { city: 'London', code: 'LHR', airport: 'Heathrow Airport' },
    endLocation: { city: 'Paris', code: 'CDG', airport: 'Charles de Gaulle' },
    startTimezone: 'BST (UTC+1)',
    endTimezone: 'CEST (UTC+2)',
    status: 'Scheduled',
  },
  {
    id: '5',
    flightNumber: 'AIC1802',
    airline: 'Air India',
    startTime: '2026-03-20T18:30:00',
    endTime: '2026-03-21T02:45:00',
    startLocation: { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi International' },
    endLocation: { city: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Maharaj' },
    startTimezone: 'IST (UTC+5.5)',
    endTimezone: 'IST (UTC+5.5)',
    status: 'On Time',
  },
  {
    id: '6',
    flightNumber: 'AI101',
    airline: 'Air India',
    startTime: '2026-03-18T22:30:00',
    endTime: '2026-03-19T05:45:00',
    startLocation: { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi International' },
    endLocation: { city: 'London', code: 'LHR', airport: 'Heathrow Airport' },
    startTimezone: 'IST (UTC+5.5)',
    endTimezone: 'BST (UTC+1)',
    status: 'On Time',
  },
  {
    id: '7',
    flightNumber: 'EK501',
    airline: 'Emirates',
    startTime: '2026-03-19T04:30:00',
    endTime: '2026-03-19T08:15:00',
    startLocation: { city: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Maharaj' },
    endLocation: { city: 'Dubai', code: 'DXB', airport: 'Dubai International' },
    startTimezone: 'IST (UTC+5.5)',
    endTimezone: 'GST (UTC+4)',
    status: 'Scheduled',
  },
];

const airports = [
  { city: 'New York', code: 'JFK', airport: 'John F. Kennedy', tz: 'EDT (UTC-4)' },
  { city: 'London', code: 'LHR', airport: 'Heathrow Airport', tz: 'BST (UTC+1)' },
  { city: 'Tokyo', code: 'HND', airport: 'Haneda Airport', tz: 'JST (UTC+9)' },
  { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi International', tz: 'IST (UTC+5.5)' },
  { city: 'Dubai', code: 'DXB', airport: 'Dubai International', tz: 'GST (UTC+4)' },
  { city: 'Singapore', code: 'SIN', airport: 'Changi Airport', tz: 'SGT (UTC+8)' },
  { city: 'Paris', code: 'CDG', airport: 'Charles de Gaulle', tz: 'CEST (UTC+2)' },
  { city: 'Sydney', code: 'SYD', airport: 'Sydney Kingsford Smith', tz: 'AEST (UTC+10)' },
  { city: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Maharaj', tz: 'IST (UTC+5.5)' },
  { city: 'Frankfurt', code: 'FRA', airport: 'Frankfurt Airport', tz: 'CEST (UTC+2)' },
];

const airlines: Record<string, string> = {
  'AA': 'American Airlines',
  'DL': 'Delta Air Lines',
  'UA': 'United Airlines',
  'BA': 'British Airways',
  'LH': 'Lufthansa',
  'EK': 'Emirates',
  'AI': 'Air India',
  'AIC': 'Air India',
  'SQ': 'Singapore Airlines',
  'QF': 'Qantas',
  'AF': 'Air France',
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const flightNumber = searchParams.get('flightNumber')?.toUpperCase() || '';

  if (!flightNumber || flightNumber.length < 2) {
    return NextResponse.json([]);
  }

  // 1. Check exact mock matches
  let results = mockFlights.filter(f => f.flightNumber === flightNumber);

  // 2. If no exact match, generate a deterministic "pseudorealistic" flight
  if (results.length === 0) {
    // Determine airline from prefix
    const prefix = flightNumber.match(/^[A-Z]+/)?.[0] || '';
    const airlineName = airlines[prefix] || 'International Airways';

    // Simple hash function to make the flight details deterministic for the same number
    const getHash = (str: string) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
      }
      return Math.abs(hash);
    };

    const hash = getHash(flightNumber);
    const originIdx = hash % airports.length;
    let destIdx = (hash + 7) % airports.length;
    if (originIdx === destIdx) destIdx = (destIdx + 1) % airports.length;

    const origin = airports[originIdx];
    const destination = airports[destIdx];

    // Generate times
    const now = new Date();
    const startTime = new Date(now.getTime() + (hash % 48) * 3600000);
    const endTime = new Date(startTime.getTime() + (2 + (hash % 12)) * 3600000);

    const statuses: Flight['status'][] = ['On Time', 'Scheduled', 'Delayed', 'Departed'];
    const status = statuses[hash % statuses.length];

    results = [{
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

  // Add partial matches from mock data (if searching "AA", show AA123)
  const partials = mockFlights.filter(f => 
    f.flightNumber.includes(flightNumber) && f.flightNumber !== flightNumber
  );
  
  const finalResults = [...results, ...partials].slice(0, 5);

  // Artificial delay for "premium" feel
  await new Promise(resolve => setTimeout(resolve, 800));

  return NextResponse.json(finalResults);
}
