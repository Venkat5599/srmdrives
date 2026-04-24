import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Route } from "@/types";
import { MapPin, Clock, ArrowRight } from "lucide-react";

interface RouteCardProps {
  route: Route;
  onClick?: () => void;
}

export function RouteCard({ route, onClick }: RouteCardProps) {
  return (
    <Card
      className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/50"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{route.routeName}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-green-500" />
            <span className="font-medium">{route.startLocation}</span>
            <ArrowRight className="h-3 w-3 text-muted-foreground" />
            <span className="font-medium">{route.endLocation}</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{route.durationMin} min</span>
            </div>
            <span>•</span>
            <span>{route.distanceKm} km</span>
            {route.stops && <span>• {route.stops.length} stops</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}