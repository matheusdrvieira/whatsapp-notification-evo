import { t } from "elysia";

export const createEvoPollNotificationDto = t.Object({
  phone: t.String({
    minLength: 10,
    maxLength: 15,
    pattern: "^[0-9]+$",
  }),
  name: t.String({
    minLength: 1,
    maxLength: 255,
  }),
  selectableCount: t.Number({
    minimum: 1,
  }),
  values: t.Array(t.String({
    minLength: 1,
    maxLength: 255,
  }), {
    minItems: 2,
  }),
});

export const sendPollNotificationOutputDto = t.Object({
  messageId: t.String(),
});
