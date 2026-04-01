import type { NotificationRepository } from "../../domain/repositories/notification.repository";
import type {
  SendTextNotificationInput,
  SendTextNotificationOutput,
} from "../../domain/types/send.types";
import { toAppError } from "../../../../shared/errors/app-error";

export class SendTextNotificationUseCase {
  constructor(
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async execute(
    input: SendTextNotificationInput,
  ): Promise<SendTextNotificationOutput> {
    try {
      return await this.notificationRepository.sendText(input);
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to send notification",
      });
    }
  }
}
