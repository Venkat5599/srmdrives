import { useQuery } from "@tanstack/react-query";
import { routeService } from "../services/route.service";

export function useRoutes() {
  return useQuery({
    queryKey: ["routes"],
    queryFn: routeService.getAll,
  });
}

export function useRoute(id: number) {
  return useQuery({
    queryKey: ["route", id],
    queryFn: () => routeService.getById(id),
    enabled: !!id,
  });
}

export function useRouteStops(id: number) {
  return useQuery({
    queryKey: ["routeStops", id],
    queryFn: () => routeService.getStops(id),
    enabled: !!id,
  });
}