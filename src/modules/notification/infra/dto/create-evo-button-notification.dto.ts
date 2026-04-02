import { t } from "elysia";

export const createEvoButtonNotificationDto = t.Object({
  phone: t.String({
    minLength: 10,
    maxLength: 15,
    pattern: "^[0-9]+$",
  }),
  title: t.String({
    minLength: 1,
    maxLength: 255,
  }),
  description: t.String({
    minLength: 1,
    maxLength: 4096,
  }),
  footer: t.String({
    minLength: 1,
    maxLength: 255,
  }),
  buttons: t.Array(
    t.Object({
      title: t.String({
        minLength: 1,
        maxLength: 255,
      }),
      displayText: t.String({
        minLength: 1,
        maxLength: 255,
      }),
      id: t.String({
        minLength: 1,
        maxLength: 255,
      }),
    }),
    {
      minItems: 1,
    },
  ),
});

export const sendButtonNotificationOutputDto = t.Object({
  messageId: t.String(),
});
