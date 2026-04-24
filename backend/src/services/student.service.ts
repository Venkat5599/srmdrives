import { db } from "../db";
import { students, bookings } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export const studentService = {
  async getProfile(studentId: number) {
    const [student] = await db.select().from(students).where(eq(students.id, studentId));
    if (!student) throw new Error("Student not found");

    const recentBookings = await db.select().from(bookings)
      .where(eq(bookings.studentId, studentId))
      .orderBy(desc(bookings.createdAt))
      .limit(10);

    return {
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        registrationNumber: student.registrationNumber,
        department: student.department,
        year: student.year,
        phone: student.phone,
      },
      recentBookings,
    };
  },

  async getBookings(studentId: number) {
    return db.select().from(bookings)
      .where(eq(bookings.studentId, studentId))
      .orderBy(desc(bookings.createdAt));
  },

  async selectBus(studentId: number, data: {
    busId: number;
    fromStop: string;
    toStop: string;
    travelDate: string;
  }) {
    const result = await db.insert(bookings).values({
      studentId,
      busId: data.busId,
      fromStop: data.fromStop,
      toStop: data.toStop,
      travelDate: new Date(data.travelDate),
      status: "confirmed",
    });

    const [booking] = await db.select().from(bookings).where(eq(bookings.id, result[0].insertId));
    return booking;
  },

  async cancelBooking(studentId: number, bookingId: number) {
    await db.update(bookings)
      .set({ status: "cancelled" })
      .where(eq(bookings.id, bookingId));

    return { success: true };
  },
};