import api from "../lib/api";
import type { Route, RouteStop } from "../types";

export const routeService = {
  getAll: async (): Promise<Route[]> => {
    const { data } = await api.get("/api/routes");
    return data;
  },

  getById: async (id: number): Promise<Route> => {
    const { data } = await api.get(`/api/routes/${id}`);
    return data;
  },

  getStops: async (id: number): Promise<RouteStop[]> => {
    const { data } = await api.get(`/api/routes/${id}/stops`);
    return data;
  },
};