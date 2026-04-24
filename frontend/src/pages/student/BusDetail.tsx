import { useParams, useNavigate } from "react-router-dom";
import { useBus, useBusLiveLocation } from "@/hooks/useBuses";
import { useRouteStops } from "@/hooks/useRoutes";
import { BusMap } from "@/components/map/BusMap";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MapPin, Users, Clock, Navigation, Phone } from "lucide-react";
import { motion } from "framer-motion";
import type { BusStatus } from "@/types";

const statusColors: Record<string, "default" | "success" | "warning" | "destructive"> = {
  active: "success",
  on_trip: "success",
  inactive: "destructive",
  maintenance: "warning",
};

export function BusDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const busId = parseInt(id || "0");

  const { data: bus, isLoading: busLoading } = useBus(busId);
  const { data: liveLocation } = useBusLiveLocation(busId);
  const { data: stops } = useRouteStops(bus?.routeId || 0);

  if (busLoading) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-8 text-center">
        <p className="text-muted-foreground">Bus not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Button variant="ghost" className="mb-4" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BusMap
              stops={stops || []}
              busLocation={liveLocation || null}
            />
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{bus.busName}</CardTitle>
                  <Badge variant={statusColors[bus.status] || "default"}>
                    {bus.status.replace("_", " ")}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{bus.busNumber}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                {bus.route && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-green-500" />
                      <span>{bus.route.startLocation} → {bus.route.endLocation}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {bus.route.durationMin} min
                      </div>
                      <span>•</span>
                      <span>{bus.route.distanceKm} km</span>
                    </div>
                  </>
                )}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  Capacity: {bus.capacity} seats
                </div>
              </CardContent>
            </Card>

            {bus.driver && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Driver</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-medium">{bus.driver.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-3.5 w-3.5" />
                      {bus.driver.phone}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {liveLocation && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="live-dot h-2 w-2 bg-green-500 rounded-full inline-block" />
                    Live Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Current: </span>
                    <span className="font-medium">{liveLocation.currentStop || "Moving"}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Next: </span>
                    <span className="font-medium">{liveLocation.nextStop || "N/A"}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Speed: </span>
                    <span className="font-medium">{liveLocation.speed} km/h</span>
                  </div>
                </CardContent>
              </Card>
            )}

            <Button
              className="w-full"
              onClick={() => navigate(`/student/track/${bus.id}`)}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Track Live
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}