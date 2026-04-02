import type {
  SendButtonNotificationInput,
  SendButtonNotificationOutput,
  SendPollNotificationInput,
  SendPollNotificationOutput,
  SendTextNotificationInput,
  SendTextNotificationOutput,
} from "../types/send.types";

export interface NotificationRepository {
  sendText(
    input: SendTextNotificationInput,
  ): Promise<SendTextNotificationOutput>;

  sendButton(
    input: SendButtonNotificationInput,
  ): Promise<SendButtonNotificationOutput>;

  sendPoll(
    input: SendPollNotificationInput,
  ): Promise<SendPollNotificationOutput>;
}
