import { EvoService } from "../../../evo/infra/services/evo.service";
import { SendTextNotificationUseCase } from "../use-cases/send-text-notification.use-case";

const notificationRepository = new EvoService();

export const sendTextNotificationUseCase = new SendTextNotificationUseCase(
  notificationRepository,
);
