import api from "../lib/api";
import type { Bus, BusSearchResult } from "../types";

export const busService = {
  getAll: async (): Promise<Bus[]> => {
    const { data } = await api.get("/api/buses");
    return data;
  },

  getById: async (id: number): Promise<Bus> => {
    const { data } = await api.get(`/api/buses/${id}`);
    return data;
  },

  search: async (from: string, to: string): Promise<BusSearchResult[]> => {
    const { data } = await api.get("/api/buses/search", {
      params: { from, to },
    });
    return data;
  },

  getLive: async (id: number) => {
    const { data } = await api.get(`/api/buses/${id}/live`);
    return data;
  },
};