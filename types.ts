
export enum AppMode {
  QuickChat = 'QUICK_CHAT',
  DeepThought = 'DEEP_THOUGHT',
  ImageEdit = 'IMAGE_EDIT',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
