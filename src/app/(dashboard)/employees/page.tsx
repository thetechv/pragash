// src/app/(dashboard)/employees/page.tsx
"use client";

import React from "react";
import { STYLES } from "@/styles/styles";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, MoreVertical, Mail, Phone, MapPin, UserPlus } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { apiService } from "@/services/api";
import { Employee } from "@/types";
import { formatDate } from "@/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function EmployeesPage() {
  const [employees, setEmployees] = React.useState<Employee[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await apiService.getEmployees();
      if (res.success) {
        setEmployees(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch employees", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) || 
    emp.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={STYLES.h1}>Employee Directory</h1>
          <p className={STYLES.muted + " mt-2"}>Manage and oversee all staff members and their access.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-6 py-6 shadow-lg shadow-indigo-600/20 gap-2">
          <UserPlus className="w-5 h-5" />
          Add Employee
        </Button>
      </div>

      <Card className={STYLES.card + " border-none overflow-hidden"}>
        <CardHeader className="border-b border-white/5 pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <Input 
                placeholder="Search by name or email..." 
                className={STYLES.input + " pl-10 h-10"} 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
               <Badge variant="outline" className="border-white/10 text-slate-400 capitalize">
                 Total: {filteredEmployees.length}
               </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/5">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-slate-300 font-semibold py-4 pl-6">Employee</TableHead>
                <TableHead className="text-slate-300 font-semibold py-4">Contact Info</TableHead>
                <TableHead className="text-slate-300 font-semibold py-4">Joined Date</TableHead>
                <TableHead className="text-slate-300 font-semibold py-4 text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                [1, 2, 3, 4, 5].map(i => (
                  <TableRow key={i} className="border-white/5">
                    <TableCell className="pl-6 py-4"><Skeleton className="h-10 w-40 bg-white/5 rounded-lg" /></TableCell>
                    <TableCell><Skeleton className="h-10 w-40 bg-white/5 rounded-lg" /></TableCell>
                    <TableCell><Skeleton className="h-10 w-32 bg-white/5 rounded-lg" /></TableCell>
                    <TableCell className="text-right pr-6"><Skeleton className="h-8 w-8 ml-auto bg-white/5 rounded-lg" /></TableCell>
                  </TableRow>
                ))
              ) : filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <TableRow key={emp._id} className="border-white/5 hover:bg-white/5 group transition-colors">
                    <TableCell className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-white tracking-tight">{emp.name}</p>
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                            <MapPin className="w-3 h-3" />
                            {emp.address || "N/A"}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Mail className="w-3 h-3 text-indigo-400/70" />
                          {emp.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Phone className="w-3 h-3 text-emerald-400/70" />
                          {emp.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <p className="text-sm text-slate-300 font-medium">
                        {formatDate(emp.createdAt)}
                      </p>
                    </TableCell>
                    <TableCell className="py-4 text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-slate-900 border-white/10 text-white rounded-xl shadow-2xl">
                          <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer rounded-lg p-2.5">Edit Profile</DropdownMenuItem>
                          <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer rounded-lg p-2.5">View Activity</DropdownMenuItem>
                          <DropdownMenuItem className="focus:bg-red-500/10 focus:text-red-400 cursor-pointer rounded-lg p-2.5 text-red-500">Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-32 text-center text-slate-500">
                    No employees found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
