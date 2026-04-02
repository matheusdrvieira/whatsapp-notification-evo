export type EvoSendTextRequest = {
  number: string;
  text: string;
};

export type EvoSendButtonRequest = {
  number: string;
  title: string;
  description: string;
  footer: string;
  buttons: EvoSendButton[];
};

export type EvoSendButton = {
  type: "reply";
  displayText: string;
  id: string;
};

export type EvoSendPollRequest = {
  number: string;
  name: string;
  selectableCount: number;
  values: string[];
};
