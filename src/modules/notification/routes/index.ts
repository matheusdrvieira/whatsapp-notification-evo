import Elysia from "elysia";
import { sendTextController } from "../infra/controllers/evo/send-text.controller";

export const notificationsRoutes = new Elysia()
  .use(sendTextController)
