export type UserTier = 'free' | 'premium';

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  tier: UserTier;
  isTyping: boolean;
}
