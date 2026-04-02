export type SendTextNotificationInput = {
  phone: string;
  message: string;
};

export type SendTextNotificationOutput = {
  messageId: string;
};

export type SendButtonNotificationButton = {
  title: string;
  displayText: string;
  id: string;
};

export type SendButtonNotificationInput = {
  phone: string;
  title: string;
  description: string;
  footer: string;
  buttons: SendButtonNotificationButton[];
};

export type SendButtonNotificationOutput = {
  messageId: string;
};

export type SendPollNotificationInput = {
  phone: string;
  name: string;
  selectableCount: number;
  values: string[];
};

export type SendPollNotificationOutput = {
  messageId: string;
};
