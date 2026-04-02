import { EvoService } from "../../../evo/infra/services/evo.service";
import { SendButtonNotificationUseCase } from "../use-cases/send-button-notification.use-case";
import { SendPollNotificationUseCase } from "../use-cases/send-poll-notification.use-case";
import { SendTextNotificationUseCase } from "../use-cases/send-text-notification.use-case";

const notificationRepository = new EvoService();

export const sendButtonNotificationUseCase = new SendButtonNotificationUseCase(
  notificationRepository,
);

export const sendPollNotificationUseCase = new SendPollNotificationUseCase(
  notificationRepository,
);

export const sendTextNotificationUseCase = new SendTextNotificationUseCase(
  notificationRepository,
);
