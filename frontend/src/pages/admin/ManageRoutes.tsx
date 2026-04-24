import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { RouteCard } from "@/components/cards/RouteCard";
import { useToast } from "@/hooks/useToast";
import { Plus } from "lucide-react";
import type { Route } from "@/types";
import { motion } from "framer-motion";

export function ManageRoutes() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    routeName: "",
    startLocation: "",
    endLocation: "",
    distanceKm: "",
    durationMin: "",
  });

  const { data: routes, isLoading } = useQuery({
    queryKey: ["adminRoutes"],
    queryFn: async () => {
      const { data } = await api.get("/api/routes");
      return data as Route[];
    },
  });

  const createRoute = useMutation({
    mutationFn: (routeData: Record<string, unknown>) => api.post("/api/admin/routes", routeData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminRoutes"] });
      setShowAdd(false);
      toast({ title: "Route created successfully", variant: "success" });
      setForm({ routeName: "", startLocation: "", endLocation: "", distanceKm: "", durationMin: "" });
    },
    onError: () => {
      toast({ title: "Failed to create route", variant: "destructive" });
    },
  });

  const deleteRoute = useMutation({
    mutationFn: (id: number) => api.delete(`/api/admin/routes/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminRoutes"] });
      toast({ title: "Route deleted", variant: "success" });
    },
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Routes</h1>
            <p className="text-muted-foreground">Add, edit, and remove bus routes</p>
          </div>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Route
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : routes && routes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routes.map((route) => (
              <div key={route.id} className="relative group">
                <RouteCard route={route} />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteRoute.mutate(route.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No routes found. Add one above.</p>
            </CardContent>
          </Card>
        )}
      </motion.div>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Route</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Route Name</Label>
              <Input
                value={form.routeName}
                onChange={(e) => setForm({ ...form, routeName: e.target.value })}
                placeholder="Campus Route A"
              />
            </div>
            <div className="space-y-2">
              <Label>Start Location</Label>
              <Input
                value={form.startLocation}
                onChange={(e) => setForm({ ...form, startLocation: e.target.value })}
                placeholder="SRM University"
              />
            </div>
            <div className="space-y-2">
              <Label>End Location</Label>
              <Input
                value={form.endLocation}
                onChange={(e) => setForm({ ...form, endLocation: e.target.value })}
                placeholder="Chennai Central"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Distance (km)</Label>
                <Input
                  type="number"
                  value={form.distanceKm}
                  onChange={(e) => setForm({ ...form, distanceKm: e.target.value })}
                  placeholder="25"
                />
              </div>
              <div className="space-y-2">
                <Label>Duration (min)</Label>
                <Input
                  type="number"
                  value={form.durationMin}
                  onChange={(e) => setForm({ ...form, durationMin: e.target.value })}
                  placeholder="45"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button
              onClick={() =>
                createRoute.mutate({
                  routeName: form.routeName,
                  startLocation: form.startLocation,
                  endLocation: form.endLocation,
                  distanceKm: parseFloat(form.distanceKm),
                  durationMin: parseInt(form.durationMin),
                })
              }
              disabled={createRoute.isPending}
            >
              {createRoute.isPending ? "Creating..." : "Create Route"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}