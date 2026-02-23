export enum Tier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

export enum TierStatus {
  ONLINE = 'ONLINE',
  BUSY = 'BUSY',
  OFFLINE = 'OFFLINE',
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  type?: 'text' | 'image';
  imageUrl?: string;
  groundingLinks?: { title: string; url: string }[];
}

export interface TierConfig {
  id: Tier;
  name: string;
  title: string;
  description: string;
  features: string[];
  model: string;
  color: string;
  accent: string;
  price: string;
  status: TierStatus;
}
