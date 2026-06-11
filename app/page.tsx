'use client';

import { useState, useEffect } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek
} from 'date-fns';
import { ChevronLeft, ChevronRight, Home, Calendar, CheckCircle, XCircle } from 'lucide-react';

type BookingType = 'blocked' | 'available' | 'checkin' | 'checkout';

interface Listing {
  id: string;
  name: string;
  bookings: Record<string, BookingType>;
}

const initialListings: Listing[] = [
  {
    id: '1',
    name: 'Sunset Villa - Miami',
    bookings: {
      '2026-06-15': 'checkin',
      '2026-06-16': 'available',
      '2026-06-17': 'available',
      '2026-06-18': 'available',
      '2026-06-19': 'checkout',
      '2026-06-20': 'blocked',
      '2026-06-21': 'blocked',
      '2026-06-22': 'available',
    },
  },
  {
    id: '2',
    name: 'Downtown Loft - NYC',
    bookings: {
      '2026-06-10': 'checkin',
      '2026-06-11': 'available',
      '2026-06-12': 'checkout',
      '2026-06-13': 'available',
      '2026-06-14': 'available',
    },
  },
  {
    id: '3',
  name: 'Beach House - San Diego',
    bookings: {
      '2026-06-25': 'checkin',
      '2026-06-26': 'available',
      '2026-06-27': 'available',
      '2026-06-28': 'available',
      '2026-06-29': 'available',
      '2026-06-30': 'checkout',
    },
  },
];

export default function Dashboard() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [selectedListing, setSelectedListing] = useState<string>('1');
  const [showAllListings, setShowAllListings] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('hostsync-listings');
    if (saved) {
      setListings(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('hostsync-listings', JSON.stringify(listings));
  }, [listings]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const currentListing = listings.find(l => l.id === selectedListing)!;

  const toggleDate = (date: Date) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    const newListings = listings.map(listing => {
      if (listing.id !== selectedListing) return listing;
      const newBookings = { ...listing.bookings };
      if (newBookings[dateKey] === 'blocked') {
        delete newBookings[dateKey];
      } else {
        newBookings[dateKey] = 'blocked';
      }
      return { ...listing, bookings: newBookings };
    });
    setListings(newListings);
  };

  const getStatusColor = (status?: BookingType) => {
    switch (status) {
      case 'blocked': return 'bg-red-500 text-white';
      case 'checkin': return 'bg-blue-500 text-white';
      case 'checkout': return 'bg-purple-500 text-white';
      case 'available': return 'bg-green-500 text-white';
      default: return 'bg-white border border-gray-200';
    }
  };

  const getStatusIcon = (status?: BookingType) => {
    switch (status) {
      case 'blocked': return <XCircle className="w-3 h-3" />;
      case 'checkin': return <CheckCircle className="w-3 h-3" />;
      case 'checkout': return <CheckCircle className="w-3 h-3" />;
      case 'available': return <Calendar className="w-3 h-3" />;
      default: return null;
    }
  };

  const displayListings = showAllListings ? listings : listings.filter(l => l.id === selectedListing);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">HostSync</h1>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={selectedListing}
              onChange={(e) => setSelectedListing(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              {listings.map(listing => (
                <option key={listing.id} value={listing.id}>
                  {listing.name}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowAllListings(!showAllListings)}
              className={`px-3 py-2 text-sm rounded-lg border ${
                showAllListings 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'bg-white text-gray-700 border-gray-300'
              }`}
            >
              {showAllListings ? 'Show Single' : 'Show All'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Blocked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Check-in</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span>Check-out</span>
          </div>
        </div>

        {/* Calendars */}
        <div className={showAllListings ? 'grid gap-6' : 'grid gap-6'}>
          {displayListings.map(listing => (
            <div key={listing.id} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">{listing.name}</h2>
                <span className="text-sm text-gray-500">
                  {Object.values(listing.bookings).filter(b => b === 'available').length} nights available
                </span>
              </div>

              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-medium">
                  {format(currentMonth, 'MMMM yyyy')}
                </h3>
                <button
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {days.map(day => {
                  const dateKey = format(day, 'yyyy-MM-dd');
                  const status = listing.bookings[dateKey];
                  const isCurrentMonth = isSameMonth(day, currentMonth);

                  return (
                    <button
                      key={dateKey}
                      onClick={() => isCurrentMonth && toggleDate(day)}
                      disabled={!isCurrentMonth}
                      className={`
                        aspect-square flex flex-col items-center justify-center text-sm rounded-lg transition-all
                        ${!isCurrentMonth ? 'opacity-30 cursor-default' : 'hover:scale-105 cursor-pointer'}
                        ${getStatusColor(status)}
                      `}
                    >
                      <span>{format(day, 'd')}</span>
                      {isCurrentMonth && getStatusIcon(status)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="text-2xl font-bold text-green-600">
              {listings.reduce((acc, l) => acc + Object.values(l.bookings).filter(b => b === 'available').length, 0)}
            </div>
            <div className="text-sm text-gray-500">Total Available Nights</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="text-2xl font-bold text-blue-600">
              {listings.reduce((acc, l) => acc + Object.values(l.bookings).filter(b => b === 'checkin').length, 0)}
            </div>
            <div className="text-sm text-gray-500">Upcoming Check-ins</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="text-2xl font-bold text-red-600">
              {listings.reduce((acc, l) => acc + Object.values(l.bookings).filter(b => b === 'blocked').length, 0)}
            </div>
            <div className="text-sm text-gray-500">Blocked Nights</div>
          </div>
        </div>
      </main>
    </div>
  );
}