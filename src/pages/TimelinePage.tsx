import React, { useEffect, useState } from 'react';
import { timelineData } from '../data/timelineData';
import { getPublicTimeline } from '../lib/api/publicApi';
import type { TimelineEvent } from '../types';
import { Clock } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';

export const TimelinePage: React.FC = () => {
  const [events, setEvents] = useState<TimelineEvent[]>(timelineData);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedEventId, setSelectedEventId] = useState<string>(timelineData[0].id);

  useEffect(() => {
    getPublicTimeline().then((list) => {
      setEvents(list);
      if (list.length > 0) {
        setSelectedEventId((curr) => (list.some((e) => e.id === curr) ? curr : list[0].id));
      }
    });
  }, []);

  const categories = ['All', 'Cosmic', 'Stellar', 'Planetary', 'Biological', 'Human Spaceflight'];

  const filteredEvents = events.filter((e) =>
    activeCategory === 'All' ? true : e.category === activeCategory
  );

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <Clock className="w-3.5 h-3.5" />
          <span>CHRONOLOGY OF THE COSMOS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
          The Cosmic Timeline
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          Traverse 13.8 billion years of history—from primordial nucleosynthesis and first stars to Earth’s biosphere and humanity’s space observatories.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
              activeCategory === cat
                ? 'bg-sky-600 text-white font-bold'
                : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {cat} {cat === 'All' ? `(${events.length})` : ''}
          </button>
        ))}
      </div>

      {/* Interactive Timeline Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2.5 max-h-[68vh] overflow-y-auto pr-1">
          {filteredEvents.map((evt) => {
            const isSelected = selectedEventId === evt.id;
            return (
              <button
                key={evt.id}
                onClick={() => setSelectedEventId(evt.id)}
                className={`w-full p-3.5 rounded-xl text-left border transition-colors ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500/50 text-slate-900 dark:text-white'
                    : 'glass-panel border-slate-200 dark:border-white/10 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-700 dark:text-amber-400 font-bold">{evt.timeAgo}</span>
                  <span className="text-slate-500 dark:text-slate-400 font-semibold">{evt.category}</span>
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-1">
                  {evt.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Selected Event Detail View */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 sticky top-24">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
              <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                {selectedEvent.category} • Status: {selectedEvent.status}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">{selectedEvent.timeAgo}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              {selectedEvent.title}
            </h2>

            <p className="text-sm text-slate-700 dark:text-slate-200 font-sans leading-relaxed">
              {selectedEvent.description}
            </p>

            <div className="glass-panel p-4 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/60 space-y-1">
              <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-bold uppercase">Cosmic Significance</span>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed">{selectedEvent.significance}</p>
            </div>

            <SourceBadge sources={selectedEvent.sources} />
          </div>
        </div>

      </div>

    </div>
  );
};
