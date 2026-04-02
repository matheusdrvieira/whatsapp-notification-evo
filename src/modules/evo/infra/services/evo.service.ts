import { isAxiosError } from "axios";
import { env } from "../../../../config/env";
import type {
  EvoSendButtonRequest,
  EvoSendPollRequest,
  EvoSendTextRequest,
} from "../../domain/types/evo.types";
import { evo } from "../../../../shared/lib/axios";
import { AppError } from "../../../../shared/errors/app-error";
import type { NotificationRepository } from "../../../notification/domain/repositories/notification.repository";
import type {
  SendButtonNotificationInput,
  SendButtonNotificationOutput,
  SendPollNotificationInput,
  SendPollNotificationOutput,
  SendTextNotificationInput,
  SendTextNotificationOutput,
} from "../../../notification/domain/types/send.types";

export class EvoService implements NotificationRepository {
  async sendText(
    input: SendTextNotificationInput,
  ): Promise<SendTextNotificationOutput> {
    try {
      const payload: EvoSendTextRequest = {
        number: input.phone,
        text: input.message,
      };

      const { data } = await evo.post(
        `/message/sendText/${encodeURIComponent(env.EVOLUTION_INSTANCE)}`,
        payload,
      );

      return {
        messageId: data.key.id,
      };
    } catch (err) {
      console.error(err);

      if (isAxiosError(err)) {
        throw new AppError({
          status: 502,
          message: "Evolution API sendText failed",
          details: err.response?.data ?? err.message,
          cause: err,
        });
      }

      throw new AppError({
        status: 502,
        message: "Could not reach Evolution API",
        details: err instanceof Error ? err.message : err,
        cause: err,
      });
    }
  }

  async sendButton(
    input: SendButtonNotificationInput,
  ): Promise<SendButtonNotificationOutput> {
    try {
      const payload: EvoSendButtonRequest = {
        number: input.phone,
        title: input.title,
        description: input.description,
        footer: input.footer,
        buttons: input.buttons.map((button) => ({
          type: "reply",
          displayText: button.displayText,
          id: button.id,
        })),
      };

      const { data } = await evo.post(
        `/message/sendButtons/${encodeURIComponent(env.EVOLUTION_INSTANCE)}`,
        payload,
      );

      return {
        messageId: data.key.id,
      };
    } catch (err) {
      console.error(err);

      if (isAxiosError(err)) {
        throw new AppError({
          status: 502,
          message: "Evolution API sendButtons failed",
          details: err.response?.data ?? err.message,
          cause: err,
        });
      }

      throw new AppError({
        status: 502,
        message: "Could not reach Evolution API",
        details: err instanceof Error ? err.message : err,
        cause: err,
      });
    }
  }

  async sendPoll(
    input: SendPollNotificationInput,
  ): Promise<SendPollNotificationOutput> {
    try {
      const payload: EvoSendPollRequest = {
        number: input.phone,
        name: input.name,
        selectableCount: input.selectableCount,
        values: input.values,
      };

      const { data } = await evo.post(
        `/message/sendPoll/${encodeURIComponent(env.EVOLUTION_INSTANCE)}`,
        payload,
      );

      return {
        messageId: data.key.id,
      };
    } catch (err) {
      console.error(err);

      if (isAxiosError(err)) {
        throw new AppError({
          status: 502,
          message: "Evolution API sendPoll failed",
          details: err.response?.data ?? err.message,
          cause: err,
        });
      }

      throw new AppError({
        status: 502,
        message: "Could not reach Evolution API",
        details: err instanceof Error ? err.message : err,
        cause: err,
      });
    }
  }
}
