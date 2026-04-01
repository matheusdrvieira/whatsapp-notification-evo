import { swagger } from "@elysiajs/swagger";
import { Elysia, t } from "elysia";
import { env } from "./config/env";
import { routes } from "./modules/routes";
import {
  AppError,
  buildErrorResponse,
  toAppError,
} from "./shared/errors/app-error";
import { requireApiKey } from "./shared/auth/auth.guard";

const app = new Elysia({ name: "notification-evo" })
  .use(
    swagger({
      provider: "swagger-ui",
      path: "/docs",
      documentation: {
        info: {
          title: "notification-evo",
          version: "1.0.50",
          description: "Servico para envio de mensagens via Evolution API.",
        },
        tags: [
          {
            name: "System",
            description: "Rotas de infraestrutura e observabilidade.",
          },
          {
            name: "Notifications",
            description: "Rotas para envio de notificacoes.",
          },
        ],
        components: {
          securitySchemes: {
            apiKeyAuth: {
              type: "apiKey",
              in: "header",
              name: "x-api-key",
            },
          },
        },
      },
    }),
  )
  .onBeforeHandle((context) => {
    requireApiKey(context);
  })
  .onError(({ code, error, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;

      return buildErrorResponse(
        new AppError({
          status: 404,
          message: "Route not found",
        }),
      );
    }

    console.error(error);

    const appError =
      code === "VALIDATION"
        ? new AppError({
            status: 400,
            message: "Invalid request payload",
            details: error,
          })
        : toAppError(error, {
            status: 500,
            message: "Internal server error",
          });

    set.status = appError.status;

    return buildErrorResponse(appError);
  })
  .get("/health", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }), {
    response: t.Object({
      status: t.String(),
      timestamp: t.String(),
    }),
    detail: {
      summary: "Health check",
      tags: ["System"],
    },
  })
  .use(routes)
  .listen(env.PORT);

console.log(
  `notification-evo running at http://${app.server?.hostname}:${app.server?.port}`
);
