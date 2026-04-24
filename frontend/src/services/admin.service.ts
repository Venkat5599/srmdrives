import api from "../lib/api";

export const adminService = {
  getStats: async () => {
    const { data } = await api.get("/api/admin/stats");
    return data;
  },

  createBus: async (busData: Record<string, unknown>) => {
    const { data } = await api.post("/api/admin/buses", busData);
    return data;
  },

  updateBus: async (id: number, busData: Record<string, unknown>) => {
    const { data } = await api.put(`/api/admin/buses/${id}`, busData);
    return data;
  },

  deleteBus: async (id: number) => {
    const { data } = await api.delete(`/api/admin/buses/${id}`);
    return data;
  },

  createRoute: async (routeData: Record<string, unknown>) => {
    const { data } = await api.post("/api/admin/routes", routeData);
    return data;
  },

  updateRoute: async (id: number, routeData: Record<string, unknown>) => {
    const { data } = await api.put(`/api/admin/routes/${id}`, routeData);
    return data;
  },

  deleteRoute: async (id: number) => {
    const { data } = await api.delete(`/api/admin/routes/${id}`);
    return data;
  },

  assignDriver: async (busId: number, driverId: number) => {
    const { data } = await api.post("/api/admin/assign-driver", { busId, driverId });
    return data;
  },
};