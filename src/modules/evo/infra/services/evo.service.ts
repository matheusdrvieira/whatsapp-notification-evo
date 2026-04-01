import { isAxiosError } from "axios";
import { env } from "../../../../config/env";
import type { EvoSendTextRequest } from "../../domain/types/evo.types";
import { evo } from "../../../../shared/lib/axios";
import { AppError } from "../../../../shared/errors/app-error";
import type { NotificationRepository } from "../../../notification/domain/repositories/notification.repository";
import type {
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
}
