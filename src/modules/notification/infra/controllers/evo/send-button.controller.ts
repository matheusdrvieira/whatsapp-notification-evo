import { Elysia } from "elysia";
import { sendButtonNotificationUseCase } from "../../../application/factory";
import { toAppError } from "../../../../../shared/errors/app-error";
import {
  createEvoButtonNotificationDto,
  sendButtonNotificationOutputDto,
} from "../../dto/create-evo-button-notification.dto";

export const sendButtonController = new Elysia({
  prefix: "/v1/notifications",
}).post(
  "/evo/send-button",
  async (context) => {
    const { body, set } = context;

    try {
      const notification = await sendButtonNotificationUseCase.execute({
        phone: body.phone,
        title: body.title,
        description: body.description,
        footer: body.footer,
        buttons: body.buttons,
      });

      set.status = 201;

      return {
        messageId: notification.messageId,
      };
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to handle send button notification",
      });
    }
  },
  {
    body: createEvoButtonNotificationDto,
    response: {
      201: sendButtonNotificationOutputDto,
    },
    detail: {
      summary: "Send button notification",
      description: "Envia uma mensagem com botoes usando a instancia configurada na Evolution API.",
      tags: ["Notifications"],
      security: [{ apiKeyAuth: [] }],
    },
  },
);
