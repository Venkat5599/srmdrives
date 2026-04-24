import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/useToast";
import { Plus } from "lucide-react";
import type { Bus } from "@/types";
import { motion } from "framer-motion";
const statusColors: Record<string, "default" | "success" | "warning" | "destructive"> = {
  active: "success",
  on_trip: "success",
  inactive: "destructive",
  maintenance: "warning",
};

export function ManageBuses() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ busNumber: "", busName: "", capacity: "", routeId: "", driverId: "" });

  const { data: buses, isLoading } = useQuery({
    queryKey: ["adminBuses"],
    queryFn: async () => {
      const { data } = await api.get("/api/buses");
      return data as Bus[];
    },
  });

  const createBus = useMutation({
    mutationFn: (busData: Record<string, unknown>) => api.post("/api/admin/buses", busData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminBuses"] });
      setShowAdd(false);
      toast({ title: "Bus created successfully", variant: "success" });
      setForm({ busNumber: "", busName: "", capacity: "", routeId: "", driverId: "" });
    },
    onError: () => {
      toast({ title: "Failed to create bus", variant: "destructive" });
    },
  });

  const deleteBus = useMutation({
    mutationFn: (id: number) => api.delete(`/api/admin/buses/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminBuses"] });
      toast({ title: "Bus deleted", variant: "success" });
    },
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Buses</h1>
            <p className="text-muted-foreground">Add, edit, and remove buses</p>
          </div>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Bus
          </Button>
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
        ) : buses && buses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {buses.map((bus) => (
              <Card key={bus.id} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{bus.busName}</CardTitle>
                    <Badge variant={statusColors[bus.status] || "default"}>
                      {bus.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{bus.busNumber}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Capacity: {bus.capacity} seats
                  </p>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteBus.mutate(bus.id)}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No buses found. Add one above.</p>
            </CardContent>
          </Card>
        )}
      </motion.div>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Bus</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Bus Number</Label>
              <Input
                value={form.busNumber}
                onChange={(e) => setForm({ ...form, busNumber: e.target.value })}
                placeholder="TN-01-AB-1234"
              />
            </div>
            <div className="space-y-2">
              <Label>Bus Name</Label>
              <Input
                value={form.busName}
                onChange={(e) => setForm({ ...form, busName: e.target.value })}
                placeholder="Campus Express"
              />
            </div>
            <div className="space-y-2">
              <Label>Capacity</Label>
              <Input
                type="number"
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                placeholder="50"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button
              onClick={() =>
                createBus.mutate({
                  busNumber: form.busNumber,
                  busName: form.busName,
                  capacity: parseInt(form.capacity),
                })
              }
              disabled={createBus.isPending}
            >
              {createBus.isPending ? "Creating..." : "Create Bus"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}