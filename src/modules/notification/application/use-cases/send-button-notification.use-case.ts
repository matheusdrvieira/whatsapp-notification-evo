import type { NotificationRepository } from "../../domain/repositories/notification.repository";
import type {
  SendButtonNotificationInput,
  SendButtonNotificationOutput,
} from "../../domain/types/send.types";
import { toAppError } from "../../../../shared/errors/app-error";

export class SendButtonNotificationUseCase {
  constructor(
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async execute(
    input: SendButtonNotificationInput,
  ): Promise<SendButtonNotificationOutput> {
    try {
      return await this.notificationRepository.sendButton(input);
    } catch (err) {
      console.error(err);
      throw toAppError(err, {
        status: 500,
        message: "Failed to send notification",
      });
    }
  }
}
