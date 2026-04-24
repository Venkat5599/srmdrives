import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, Bus, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export function Analytics() {
  const { data: stats } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const { data } = await api.get("/api/admin/stats");
      return data;
    },
  });

  const metrics = [
    { label: "Total Students", value: stats?.totalStudents || 0, icon: Users },
    { label: "Total Buses", value: stats?.totalBuses || 0, icon: Bus },
    { label: "Active Trips", value: stats?.activeTrips || 0, icon: TrendingUp },
    { label: "Avg Occupancy", value: `${stats?.avgOccupancy || 0}%`, icon: BarChart3 },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground mb-8">
          Platform usage and performance insights
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => (
            <Card key={metric.label}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 p-3">
                    <metric.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Route Popularity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
                Chart data will be available with live data
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Daily Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
                Booking trends will be available with live data
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}