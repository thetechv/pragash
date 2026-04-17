// src/app/(dashboard)/dashboard/page.tsx
"use client";

import React from "react";
import { STYLES } from "@/styles/styles";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Calendar, TrendingUp, AlertCircle, Clock } from "lucide-react";
import { apiService } from "@/services/api";
import { Employee, PragashEvent } from "@/types";
import { formatDate } from "@/utils";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [stats, setStats] = React.useState({
    employees: 0,
    events: 0,
    upcomingEvents: 0,
  });
  const [recentEvents, setRecentEvents] = React.useState<PragashEvent[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadData() {
      try {
        const [empRes, eventRes] = await Promise.all([
          apiService.getEmployees(),
          apiService.getEvents(),
        ]);

        if (empRes.success && eventRes.success) {
          const events = eventRes.data || [];
          const now = new Date();
          const upcoming = events.filter(e => new Date(e.eventDate) > now).length;
          
          setStats({
            employees: empRes.data?.length || 0,
            events: events.length,
            upcomingEvents: upcoming,
          });
          
          setRecentEvents(events.slice(0, 5));
        }
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const statCards = [
    { label: "Total Employees", value: stats.employees, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Events", value: stats.events, icon: Calendar, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Upcoming Events", value: stats.upcomingEvents, icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Pending Tasks", value: 3, icon: AlertCircle, color: "text-amber-400", bg: "bg-amber-500/10" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className={STYLES.h1}>Control Center</h1>
        <p className={STYLES.muted + " mt-2"}>Welcome to your premium management dashboard.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <Card key={i} className={STYLES.card + " border-none"}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">{stat.label}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {loading ? "..." : stat.value}
              </div>
              <p className="text-xs text-emerald-500 mt-1 flex items-center">
                +12% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Events */}
        <Card className={STYLES.card + " col-span-2 border-none"}>
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-400" />
              Recent Events
            </CardTitle>
            <CardDescription className="text-slate-400">Manage your latest organized events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                [1, 2, 3].map(i => <div key={i} className="h-16 bg-white/5 animate-pulse rounded-xl" />)
              ) : recentEvents.length > 0 ? (
                recentEvents.map((event) => (
                  <div key={event._id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex items-center gap-4">
                      {event.images?.[0] ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10">
                          <img src={event.images[0].url} alt={event.title} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                          <Calendar className="w-6 h-6 text-indigo-400" />
                        </div>
                      )}
                      <div>
                        <h4 className="font-semibold text-white">{event.title}</h4>
                        <p className="text-xs text-slate-400">{event.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-200">{formatDate(event.eventDate, "MMM dd, yyyy")}</p>
                      <Badge variant="outline" className="mt-1 border-indigo-500/30 text-indigo-400 bg-indigo-500/5">
                        Confirmed
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500">No events found.</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions/Info */}
        <div className="space-y-6">
          <Card className={STYLES.card + " border-none bg-gradient-to-br from-indigo-600/20 to-purple-600/20"}>
            <CardHeader>
              <CardTitle className="text-white text-lg">Quick Start</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-white/10 rounded-xl cursor-not-allowed opacity-50 border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-indigo-500 rounded-lg"><Users className="w-4 h-4 text-white" /></div>
                <span className="text-sm font-medium text-white">Add New Employee</span>
              </div>
               <div className="p-3 bg-white/10 rounded-xl cursor-not-allowed opacity-50 border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-purple-500 rounded-lg"><Calendar className="w-4 h-4 text-white" /></div>
                <span className="text-sm font-medium text-white">Schedule Event</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className={STYLES.card + " border-none"}>
            <CardHeader>
              <CardTitle className="text-white text-lg font-semibold">Security Health</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex items-center justify-between text-sm mb-4">
                 <span className="text-slate-400">System Status</span>
                 <span className="text-emerald-400 font-medium">Optimal</span>
               </div>
               <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                 <div className="bg-emerald-500 h-full w-[94%]" />
               </div>
               <p className="text-xs text-slate-500 mt-2">All backend services are running within normal parameters.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
