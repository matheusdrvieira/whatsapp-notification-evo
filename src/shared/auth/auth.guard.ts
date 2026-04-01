import { env } from "../../config/env";
import { AppError, toAppError } from "../errors/app-error";

const PUBLIC_PATHS = new Set(["/health"]);

export const requireApiKey = ({ request }: { request: Request }) => {
  try {
    const pathname = new URL(request.url).pathname;

    if (
      PUBLIC_PATHS.has(pathname) ||
      pathname.startsWith("/docs")
    ) {
      return;
    }

    const apiKey = request.headers.get("x-api-key");

    if (!apiKey || apiKey !== env.API_KEY) {
      throw new AppError({
        status: 401,
        message: "Unauthorized",
      });
    }
  } catch (err) {
    console.error(err);
    throw toAppError(err, {
      status: 401,
      message: "Failed to validate API key",
    });
  }
};
