import { Elysia } from "elysia";
import { sendPollNotificationUseCase } from "../../../application/factory";
import { toAppError } from "../../../../../shared/errors/app-error";
import {
  createEvoPollNotificationDto,
  sendPollNotificationOutputDto,
} from "../../dto/create-evo-poll-notification.dto";

export const sendPollController = new Elysia({
  prefix: "/v1/notifications",
}).post(
  "/evo/send-poll",
  async (context) => {
    const { body, set } = context;

    try {
      const notification = await sendPollNotificationUseCase.execute({
        phone: body.phone,
        name: body.name,
        selectableCount: body.selectableCount,
        values: body.values,
      });

      set.status = 201;

      return {
        messageId: notification.messageId,
      };
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to handle send poll notification",
      });
    }
  },
  {
    body: createEvoPollNotificationDto,
    response: {
      201: sendPollNotificationOutputDto,
    },
    detail: {
      summary: "Send poll notification",
      description: "Envia uma enquete usando a instancia configurada na Evolution API.",
      tags: ["Notifications"],
      security: [{ apiKeyAuth: [] }],
    },
  },
);
