import { t } from "elysia";

export const createEvoTextNotificationDto = t.Object({
  phone: t.String({
    minLength: 10,
    maxLength: 15,
    pattern: "^[0-9]+$",
  }),
  message: t.String({
    minLength: 1,
    maxLength: 4096,
  }),
});

export const sendTextNotificationOutputDto = t.Object({
  messageId: t.String(),
});
