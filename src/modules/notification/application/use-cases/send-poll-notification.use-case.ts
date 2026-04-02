import type { NotificationRepository } from "../../domain/repositories/notification.repository";
import type {
  SendPollNotificationInput,
  SendPollNotificationOutput,
} from "../../domain/types/send.types";
import { toAppError } from "../../../../shared/errors/app-error";

export class SendPollNotificationUseCase {
  constructor(
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async execute(
    input: SendPollNotificationInput,
  ): Promise<SendPollNotificationOutput> {
    try {
      return await this.notificationRepository.sendPoll(input);
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to send notification",
      });
    }
  }
}
