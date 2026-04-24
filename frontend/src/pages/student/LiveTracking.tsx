import { useParams, useNavigate } from "react-router-dom";
import { useBus, useBusLiveLocation } from "@/hooks/useBuses";
import { useRouteStops } from "@/hooks/useRoutes";
import { BusMap } from "@/components/map/BusMap";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Radio } from "lucide-react";
import { motion } from "framer-motion";

export function LiveTracking() {
  const { busId } = useParams<{ busId: string }>();
  const navigate = useNavigate();
  const id = parseInt(busId || "0");

  const { data: bus } = useBus(id);
  const { data: liveLocation } = useBusLiveLocation(id);
  const { data: stops } = useRouteStops(bus?.routeId || 0);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">
                {bus?.busName || "Live Tracking"}
              </h1>
              <p className="text-sm text-muted-foreground">{bus?.busNumber}</p>
            </div>
          </div>
          {liveLocation && (
            <Badge variant="success" className="flex items-center gap-1">
              <span className="live-dot h-2 w-2 bg-green-300 rounded-full" />
              LIVE
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <BusMap
              stops={stops || []}
              busLocation={liveLocation || null}
              animated
            />
          </div>

          <div className="space-y-4">
            {liveLocation && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Radio className="h-4 w-4 text-green-500" />
                    Real-time Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <p className="text-muted-foreground">Current Stop</p>
                    <p className="font-medium">{liveLocation.currentStop || "En route"}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground">Next Stop</p>
                    <p className="font-medium">{liveLocation.nextStop || "N/A"}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground">Speed</p>
                    <p className="font-medium">{liveLocation.speed} km/h</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {stops && stops.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Route Stops</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stops.map((stop, idx) => (
                      <div key={stop.id} className="flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`rounded-full h-3 w-3 ${
                              idx === 0
                                ? "bg-green-500"
                                : idx === stops.length - 1
                                ? "bg-red-500"
                                : "bg-blue-500"
                            }`}
                          />
                          {idx < stops.length - 1 && (
                            <div className="w-0.5 h-6 bg-border" />
                          )}
                        </div>
                        <div className="text-sm">
                          <p className="font-medium">{stop.stopName}</p>
                          <p className="text-muted-foreground">{stop.etaMinutes} min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}