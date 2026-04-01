import { Elysia } from "elysia";
import { sendTextNotificationUseCase } from "../../../application/factory";
import { toAppError } from "../../../../../shared/errors/app-error";
import {
  createEvoTextNotificationDto,
  sendTextNotificationOutputDto,
} from "../../dto/create-evo-text-notification.dto";

export const sendTextController = new Elysia({
  prefix: "/v1/notifications",
}).post(
  "/evo/send-text",
  async (context) => {
    const { body, set } = context;

    try {
      const notification = await sendTextNotificationUseCase.execute({
        phone: body.phone,
        message: body.message,
      });

      set.status = 201;

      return {
        messageId: notification.messageId,
      };
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to handle send text notification",
      });
    }
  },
  {
    body: createEvoTextNotificationDto,
    response: {
      201: sendTextNotificationOutputDto,
    },
    detail: {
      summary: "Send text notification",
      description: "Envia uma mensagem de texto usando a instancia configurada na Evolution API.",
      tags: ["Notifications"],
      security: [{ apiKeyAuth: [] }],
    },
  },
);
