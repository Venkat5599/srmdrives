export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  LOGIN: "/login",
  REGISTER: "/register",
  STUDENT: "/student",
  STUDENT_SEARCH: "/student/search",
  STUDENT_BUS: "/student/bus/:id",
  STUDENT_TRACK: "/student/track/:busId",
  STUDENT_BOOKINGS: "/student/bookings",
  DRIVER: "/driver",
  DRIVER_TRIP: "/driver/trip",
  ADMIN: "/admin",
  ADMIN_BUSES: "/admin/buses",
  ADMIN_ROUTES: "/admin/routes",
  ADMIN_DRIVERS: "/admin/drivers",
  ADMIN_ANALYTICS: "/admin/analytics",
} as const;

export const BUS_STATUSES = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  MAINTENANCE: "maintenance",
  ON_TRIP: "on_trip",
} as const;

export const BOOKING_STATUSES = {
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
} as const;

export const SRM_LOCATION = {
  lat: 12.8231,
  lng: 80.0444,
  name: "SRM University, Kattankulathur",
};

export const DEFAULT_MAP_CENTER: [number, number] = [12.8231, 80.0444];
export const DEFAULT_MAP_ZOOM = 14;