import { useQuery } from "@tanstack/react-query";
import { busService } from "../services/bus.service";

export function useBuses() {
  return useQuery({
    queryKey: ["buses"],
    queryFn: busService.getAll,
  });
}

export function useBus(id: number) {
  return useQuery({
    queryKey: ["bus", id],
    queryFn: () => busService.getById(id),
    enabled: !!id,
  });
}

export function useBusSearch(from: string, to: string) {
  return useQuery({
    queryKey: ["busSearch", from, to],
    queryFn: () => busService.search(from, to),
    enabled: !!from && !!to,
  });
}

export function useBusLiveLocation(id: number) {
  return useQuery({
    queryKey: ["busLive", id],
    queryFn: () => busService.getLive(id),
    enabled: !!id,
    refetchInterval: 5000,
  });
}