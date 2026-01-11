export interface Message {
  id?: string;
  subject: string;
  text: string;
  date: string;
}

export interface CreateMessageRequest {
  subject: string;
  text: string;
}
