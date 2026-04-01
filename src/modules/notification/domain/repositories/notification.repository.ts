import type {
  SendTextNotificationInput,
  SendTextNotificationOutput,
} from "../types/send.types";

export interface NotificationRepository {
  sendText(
    input: SendTextNotificationInput,
  ): Promise<SendTextNotificationOutput>;
}
