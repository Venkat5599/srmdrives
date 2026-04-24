import { db } from "../db";
import { feedback } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export const feedbackService = {
  async create(data: {
    studentId: number;
    busId: number;
    rating: number;
    comment?: string;
  }) {
    const result = await db.insert(feedback).values({
      studentId: data.studentId,
      busId: data.busId,
      rating: data.rating,
      comment: data.comment ?? null,
    });

    const [newFeedback] = await db.select().from(feedback).where(eq(feedback.id, result[0].insertId));
    return newFeedback;
  },

  async getByBus(busId: number) {
    return db.select().from(feedback)
      .where(eq(feedback.busId, busId))
      .orderBy(desc(feedback.createdAt));
  },
};