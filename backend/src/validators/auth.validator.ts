import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "driver", "admin"]),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  registrationNumber: z.string().optional(),
  department: z.string().optional(),
  year: z.number().min(1).max(5).optional(),
  licenseNumber: z.string().optional(),
}).refine(
  (data) => {
    if (data.role === "student") {
      return !!data.registrationNumber && !!data.department;
    }
    return true;
  },
  { message: "Registration number and department are required for students" }
).refine(
  (data) => {
    if (data.role === "driver") {
      return !!data.licenseNumber;
    }
    return true;
  },
  { message: "License number is required for drivers" }
);

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const busSearchSchema = z.object({
  from: z.string().min(1, "From location is required"),
  to: z.string().min(1, "To location is required"),
});

export const bookingSchema = z.object({
  busId: z.number().int().positive(),
  fromStop: z.string().min(1),
  toStop: z.string().min(1),
  travelDate: z.string().min(1),
});

export const busSchema = z.object({
  busNumber: z.string().min(1),
  busName: z.string().min(1),
  capacity: z.number().int().positive(),
  routeId: z.number().int().positive().optional(),
  driverId: z.number().int().positive().optional(),
});

export const routeSchema = z.object({
  routeName: z.string().min(1),
  startLocation: z.string().min(1),
  endLocation: z.string().min(1),
  distanceKm: z.number().positive().optional(),
  durationMin: z.number().int().positive().optional(),
});

export const locationUpdateSchema = z.object({
  busId: z.number().int().positive(),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  speed: z.number().min(0).optional(),
});

export const feedbackSchema = z.object({
  busId: z.number().int().positive(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
});