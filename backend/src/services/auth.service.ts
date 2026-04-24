import { db } from "../db";
import { students, drivers, admins } from "../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateTokens } from "../utils/jwt";

export const authService = {
  async registerStudent(data: {
    name: string;
    email: string;
    password: string;
    registrationNumber: string;
    phone: string;
    department?: string;
    year?: number;
  }) {
    const existing = await db.select().from(students).where(eq(students.email, data.email));
    if (existing.length > 0) {
      throw new Error("Email already registered");
    }

    const existingReg = await db.select().from(students).where(eq(students.registrationNumber, data.registrationNumber));
    if (existingReg.length > 0) {
      throw new Error("Registration number already registered");
    }

    const passwordHash = await hashPassword(data.password);
    const result = await db.insert(students).values({
      name: data.name,
      email: data.email,
      passwordHash,
      registrationNumber: data.registrationNumber,
      phone: data.phone,
      department: data.department ?? null,
      year: data.year ?? null,
    });

    const [newStudent] = await db.select().from(students).where(eq(students.id, result[0].insertId));
    const tokens = generateTokens({ id: newStudent.id, email: newStudent.email, role: "student" });

    return {
      user: {
        id: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        role: "student",
        registrationNumber: newStudent.registrationNumber,
        department: newStudent.department,
        year: newStudent.year,
        phone: newStudent.phone,
      },
      ...tokens,
    };
  },

  async registerDriver(data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    licenseNumber: string;
  }) {
    const existing = await db.select().from(drivers).where(eq(drivers.email, data.email));
    if (existing.length > 0) {
      throw new Error("Email already registered");
    }

    const passwordHash = await hashPassword(data.password);
    const result = await db.insert(drivers).values({
      name: data.name,
      email: data.email,
      passwordHash,
      phone: data.phone,
      licenseNumber: data.licenseNumber,
    });

    const [newDriver] = await db.select().from(drivers).where(eq(drivers.id, result[0].insertId));
    const tokens = generateTokens({ id: newDriver.id, email: newDriver.email, role: "driver" });

    return {
      user: {
        id: newDriver.id,
        name: newDriver.name,
        email: newDriver.email,
        role: "driver",
        phone: newDriver.phone,
        licenseNumber: newDriver.licenseNumber,
      },
      ...tokens,
    };
  },

  async login(email: string, password: string, role: string) {
    let user: any;

    if (role === "student") {
      const [found] = await db.select().from(students).where(eq(students.email, email));
      user = found;
    } else if (role === "driver") {
      const [found] = await db.select().from(drivers).where(eq(drivers.email, email));
      user = found;
    } else if (role === "admin") {
      const [found] = await db.select().from(admins).where(eq(admins.email, email));
      user = found;
    }

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      throw new Error("Invalid credentials");
    }

    const tokens = generateTokens({ id: user.id, email: user.email, role });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
        phone: user.phone ?? undefined,
        ...(role === "student" ? { registrationNumber: user.registrationNumber, department: user.department, year: user.year } : {}),
        ...(role === "driver" ? { licenseNumber: user.licenseNumber } : {}),
      },
      ...tokens,
    };
  },

  async getMe(userId: number, role: string) {
    let user: any;

    if (role === "student") {
      const [found] = await db.select().from(students).where(eq(students.id, userId));
      user = found;
    } else if (role === "driver") {
      const [found] = await db.select().from(drivers).where(eq(drivers.id, userId));
      user = found;
    } else if (role === "admin") {
      const [found] = await db.select().from(admins).where(eq(admins.id, userId));
      user = found;
    }

    if (!user) {
      throw new Error("User not found");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role,
      phone: user.phone ?? undefined,
    };
  },
};