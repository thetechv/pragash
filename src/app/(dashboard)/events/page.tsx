// src/app/(dashboard)/events/page.tsx
"use client";

import React from "react";
import { STYLES } from "@/styles/styles";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, MapPin, Plus, MoreHorizontal, Image as ImageIcon, Search } from "lucide-react";
import { apiService } from "@/services/api";
import { PragashEvent } from "@/types";
import { formatDate } from "@/utils";
import { Input } from "@/components/ui/input";

export default function EventsPage() {
  const [events, setEvents] = React.useState<PragashEvent[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await apiService.getEvents();
      if (res.success) {
        setEvents(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch events", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={STYLES.h1}>Event Management</h1>
          <p className={STYLES.muted + " mt-2"}>Create and coordinate your upcoming organizational events.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64 hidden md:block">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <Input 
              placeholder="Search events..." 
              className={STYLES.input + " pl-10 h-10 border-white/5"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl px-6 py-6 shadow-lg shadow-indigo-600/20 gap-2">
            <Plus className="w-5 h-5" />
            New Event
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Card key={i} className={STYLES.card + " border-none h-[400px] animate-pulse"}>
              <Skeleton className="h-48 w-full bg-white/5 rounded-t-2xl" />
              <div className="p-6 space-y-4">
                <Skeleton className="h-6 w-3/4 bg-white/5" />
                <Skeleton className="h-4 w-1/2 bg-white/5" />
                <Skeleton className="h-10 w-full bg-white/5 mt-auto" />
              </div>
            </Card>
          ))}
        </div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card key={event._id} className={STYLES.card + " group border-none p-0 overflow-hidden flex flex-col"}>
              <div className="relative h-48 w-full overflow-hidden">
                {event.images?.[0] ? (
                  <img 
                    src={event.images[0].url} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                ) : (
                  <div className="w-full h-full bg-indigo-900/20 flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-indigo-500/30" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-black/60 backdrop-blur-md border-white/10 text-white">
                    {formatDate(event.eventDate, "MMM dd")}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="p-6 pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl text-white font-bold leading-tight line-clamp-2">
                    {event.title}
                  </CardTitle>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:bg-white/10 text-slate-400">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-indigo-400 mt-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">{formatDate(event.eventDate, "EEEE, p")}</span>
                </div>
              </CardHeader>

              <CardContent className="p-6 pt-2 flex-grow">
                <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                  {event.description || "No description provided for this event."}
                </p>
                <div className="flex items-center gap-2 text-slate-500 mt-4 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{event.location}</span>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl transition-all">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <Calendar className="w-16 h-16 text-slate-700 mb-4" />
          <h3 className="text-xl font-semibold text-slate-300">No events found</h3>
          <p className="text-slate-500 mt-1">Try adjusting your search or create a new event.</p>
          <Button variant="link" onClick={() => setSearch("")} className="text-indigo-400 mt-4">Clear search</Button>
        </div>
      )}
    </div>
  );
}
