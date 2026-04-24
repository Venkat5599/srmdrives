import { Context } from "hono";

export function success(c: Context, data: any, message?: string, status = 200) {
  return c.json(
    {
      success: true,
      data,
      message: message || "Success",
    },
    status
  );
}

export function error(c: Context, message: string, status = 400) {
  return c.json(
    {
      success: false,
      message,
    },
    status
  );
}

export function paginated(c: Context, data: any[], total: number, page: number, limit: number) {
  return c.json({
    success: true,
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
}