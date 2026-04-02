import Elysia from "elysia";
import { sendButtonController } from "../infra/controllers/evo/send-button.controller";
import { sendPollController } from "../infra/controllers/evo/send-poll.controller";
import { sendTextController } from "../infra/controllers/evo/send-text.controller";

export const notificationsRoutes = new Elysia()
  .use(sendButtonController)
  .use(sendPollController)
  .use(sendTextController)
