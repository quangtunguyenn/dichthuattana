import "server-only";
import { ZodError } from "zod";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export function ok<T>(data: T, init?: ResponseInit) {
  return Response.json({ data }, init);
}

/** Bọc route handler để trả lỗi JSON thống nhất. */
export function handle<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (err) {
      if (err instanceof HttpError) {
        return Response.json({ error: err.message }, { status: err.status });
      }
      if (err instanceof ZodError) {
        return Response.json({ error: "Dữ liệu không hợp lệ", issues: err.issues }, { status: 400 });
      }
      console.error(err);
      return Response.json({ error: "Lỗi máy chủ" }, { status: 500 });
    }
  };
}
