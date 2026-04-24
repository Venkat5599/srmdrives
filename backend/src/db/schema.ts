import { mysqlTable, varchar, int, text, timestamp, datetime, decimal, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { sql } from "drizzle-orm";

export const students = mysqlTable("students", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  registrationNumber: varchar("registration_number", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  department: varchar("department", { length: 100 }),
  year: int("year"),
  phone: varchar("phone", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const drivers = mysqlTable("drivers", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  licenseNumber: varchar("license_number", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const admins = mysqlTable("admins", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 20 }).default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const routes = mysqlTable("routes", {
  id: int("id").primaryKey().autoincrement(),
  routeName: varchar("route_name", { length: 255 }).notNull(),
  startLocation: varchar("start_location", { length: 255 }).notNull(),
  endLocation: varchar("end_location", { length: 255 }).notNull(),
  distanceKm: decimal("distance_km", { precision: 10, scale: 2 }),
  durationMin: int("duration_min"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const routeStops = mysqlTable("route_stops", {
  id: int("id").primaryKey().autoincrement(),
  routeId: int("route_id").notNull(),
  stopName: varchar("stop_name", { length: 255 }).notNull(),
  stopOrder: int("stop_order").notNull(),
  lat: decimal("lat", { precision: 10, scale: 7 }).notNull(),
  lng: decimal("lng", { precision: 10, scale: 7 }).notNull(),
  etaMinutes: int("eta_minutes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const buses = mysqlTable("buses", {
  id: int("id").primaryKey().autoincrement(),
  busNumber: varchar("bus_number", { length: 50 }).notNull().unique(),
  busName: varchar("bus_name", { length: 255 }).notNull(),
  capacity: int("capacity").notNull(),
  routeId: int("route_id"),
  driverId: int("driver_id"),
  status: varchar("status", { length: 20 }).default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const liveLocations = mysqlTable("live_locations", {
  id: int("id").primaryKey().autoincrement(),
  busId: int("bus_id").notNull(),
  lat: decimal("lat", { precision: 10, scale: 7 }).notNull(),
  lng: decimal("lng", { precision: 10, scale: 7 }).notNull(),
  speed: decimal("speed", { precision: 5, scale: 1 }).default("0"),
  currentStop: varchar("current_stop", { length: 255 }),
  nextStop: varchar("next_stop", { length: 255 }),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const bookings = mysqlTable("bookings", {
  id: int("id").primaryKey().autoincrement(),
  studentId: int("student_id").notNull(),
  busId: int("bus_id").notNull(),
  fromStop: varchar("from_stop", { length: 255 }).notNull(),
  toStop: varchar("to_stop", { length: 255 }).notNull(),
  travelDate: datetime("travel_date").notNull(),
  status: varchar("status", { length: 20 }).default("confirmed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const notifications = mysqlTable("notifications", {
  id: int("id").primaryKey().autoincrement(),
  userId: int("user_id").notNull(),
  userType: varchar("user_type", { length: 20 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 20 }).default("info").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const feedback = mysqlTable("feedback", {
  id: int("id").primaryKey().autoincrement(),
  studentId: int("student_id").notNull(),
  busId: int("bus_id").notNull(),
  rating: int("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const studentRelations = relations(students, ({ many }) => ({
  bookings: many(bookings),
  feedback: many(feedback),
  notifications: many(notifications),
}));

export const driverRelations = relations(drivers, ({ one, many }) => ({
  bus: one(buses, {
    fields: [drivers.id],
    references: [buses.driverId],
  }),
}));

export const routeRelations = relations(routes, ({ many }) => ({
  stops: many(routeStops),
  buses: many(buses),
}));

export const routeStopRelations = relations(routeStops, ({ one }) => ({
  route: one(routes, {
    fields: [routeStops.routeId],
    references: [routes.id],
  }),
}));

export const busRelations = relations(buses, ({ one, many }) => ({
  route: one(routes, {
    fields: [buses.routeId],
    references: [routes.id],
  }),
  driver: one(drivers, {
    fields: [buses.driverId],
    references: [drivers.id],
  }),
  liveLocations: many(liveLocations),
  bookings: many(bookings),
}));

export const liveLocationRelations = relations(liveLocations, ({ one }) => ({
  bus: one(buses, {
    fields: [liveLocations.busId],
    references: [buses.id],
  }),
}));

export const bookingRelations = relations(bookings, ({ one }) => ({
  student: one(students, {
    fields: [bookings.studentId],
    references: [students.id],
  }),
  bus: one(buses, {
    fields: [bookings.busId],
    references: [buses.id],
  }),
}));

export const notificationRelations = relations(notifications, ({ one }) => ({
  student: one(students, {
    fields: [notifications.userId],
    references: [students.id],
  }),
}));

export const feedbackRelations = relations(feedback, ({ one }) => ({
  student: one(students, {
    fields: [feedback.studentId],
    references: [students.id],
  }),
  bus: one(buses, {
    fields: [feedback.busId],
    references: [buses.id],
  }),
}));