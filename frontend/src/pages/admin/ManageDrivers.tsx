import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/useToast";
import type { Driver } from "@/types";
import { motion } from "framer-motion";

export function ManageDrivers() {
  const { toast } = useToast();

  const { data: drivers, isLoading } = useQuery({
    queryKey: ["adminDrivers"],
    queryFn: async () => {
      const { data } = await api.get("/api/admin/drivers");
      return data as Driver[];
    },
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Drivers</h1>
            <p className="text-muted-foreground">View and manage driver assignments</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : drivers && drivers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {drivers.map((driver) => (
              <Card key={driver.id}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{driver.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">
                      Email: {driver.email}
                    </p>
                    <p className="text-muted-foreground">
                      Phone: {driver.phone}
                    </p>
                    <p className="text-muted-foreground">
                      License: {driver.licenseNumber}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No drivers found.</p>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}