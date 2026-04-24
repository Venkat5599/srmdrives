import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { useGeolocation } from "@/hooks/useLocation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/useToast";
import { Play, Square, MapPin, Radio } from "lucide-react";
import { motion } from "framer-motion";

export function TripControl() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { location, startWatch, watching } = useGeolocation();

  const [tripActive, setTripActive] = useState(false);
  const [currentStopIndex, setCurrentStopIndex] = useState(0);

  const { data: dashboard } = useQuery({
    queryKey: ["driverDashboard"],
    queryFn: async () => {
      const { data } = await api.get("/api/driver/dashboard");
      return data;
    },
  });

  const { data: routeStops } = useQuery({
    queryKey: ["driverRouteStops"],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/routes/${dashboard?.currentRoute?.id}/stops`
      );
      return data;
    },
    enabled: !!dashboard?.currentRoute?.id,
  });

  const startTrip = useMutation({
    mutationFn: () => api.post("/api/driver/start-trip", { busId: dashboard?.assignedBus?.id }),
    onSuccess: () => {
      setTripActive(true);
      startWatch();
      toast({ title: "Trip started!", variant: "success" });
      queryClient.invalidateQueries({ queryKey: ["driverDashboard"] });
    },
    onError: () => {
      toast({ title: "Failed to start trip", variant: "destructive" });
    },
  });

  const endTrip = useMutation({
    mutationFn: () => api.post("/api/driver/end-trip", { busId: dashboard?.assignedBus?.id }),
    onSuccess: () => {
      setTripActive(false);
      toast({ title: "Trip ended", variant: "success" });
      queryClient.invalidateQueries({ queryKey: ["driverDashboard"] });
    },
    onError: () => {
      toast({ title: "Failed to end trip", variant: "destructive" });
    },
  });

  const markNextStop = useMutation({
    mutationFn: () => api.post("/api/driver/mark-next-stop", { busId: dashboard?.assignedBus?.id }),
    onSuccess: () => {
      setCurrentStopIndex((prev) => prev + 1);
      toast({ title: "Marked next stop", variant: "success" });
    },
  });

  const updateLocation = useMutation({
    mutationFn: () => {
      if (!location || !dashboard?.assignedBus?.id) return Promise.reject();
      return api.post("/api/driver/update-location", {
        busId: dashboard.assignedBus.id,
        lat: location.lat,
        lng: location.lng,
        speed: location.speed,
      });
    },
  });

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Trip Control</h1>
        <p className="text-muted-foreground mb-8">
          Manage your active trip and update your location
        </p>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Trip Status</CardTitle>
                <Badge variant={tripActive ? "success" : "secondary"}>
                  {tripActive ? "On Trip" : "Idle"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Bus</p>
                  <p className="font-medium">{dashboard?.assignedBus?.busName || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Route</p>
                  <p className="font-medium">{dashboard?.currentRoute?.routeName || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">GPS Status</p>
                  <p className="font-medium flex items-center gap-1">
                    <Radio className={`h-3 w-3 ${watching ? "text-green-500" : "text-red-500"}`} />
                    {watching ? "Active" : "Inactive"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Current Stop</p>
                  <p className="font-medium">
                    {routeStops?.[currentStopIndex]?.stopName || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                {!tripActive ? (
                  <Button
                    className="flex-1"
                    onClick={() => startTrip.mutate()}
                    disabled={startTrip.isPending}
                  >
                    <Play className="h-4 w-4 mr-2" /> Start Trip
                  </Button>
                ) : (
                  <>
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => markNextStop.mutate()}
                      disabled={markNextStop.isPending}
                    >
                      <MapPin className="h-4 w-4 mr-2" /> Mark Next Stop
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => endTrip.mutate()}
                      disabled={endTrip.isPending}
                    >
                      <Square className="h-4 w-4 mr-2" /> End Trip
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {tripActive && routeStops && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Route Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {routeStops.map((stop: any, idx: number) => (
                    <div key={stop.id} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className={`rounded-full h-3 w-3 ${
                            idx < currentStopIndex
                              ? "bg-green-500"
                              : idx === currentStopIndex
                              ? "bg-blue-500 live-dot"
                              : "bg-muted"
                          }`}
                        />
                        {idx < routeStops.length - 1 && (
                          <div
                            className={`w-0.5 h-6 ${
                              idx < currentStopIndex ? "bg-green-500" : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                      <div className="text-sm">
                        <p className={`font-medium ${idx < currentStopIndex ? "text-muted-foreground line-through" : ""}`}>
                          {stop.stopName}
                        </p>
                        <p className="text-muted-foreground">{stop.etaMinutes} min</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </motion.div>
    </div>
  );
}