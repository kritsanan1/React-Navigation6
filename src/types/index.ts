export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isPremium: boolean;
  createdAt: string;
}

export interface SocialAccount {
  id: string;
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'tiktok';
  username: string;
  profileImage: string;
  isConnected: boolean;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
  followers?: number;
  connectionHealth: 'healthy' | 'warning' | 'error';
}

export interface Post {
  id: string;
  content: string;
  platforms: string[];
  mediaUrls: string[];
  scheduledDate?: string;
  publishedDate?: string;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
    reach: number;
  };
}

export interface Message {
  id: string;
  platform: string;
  sender: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  conversationId: string;
}

export interface Comment {
  id: string;
  platform: string;
  postId: string;
  author: string;
  authorAvatar?: string;
  content: string;
  timestamp: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  isModerated: boolean;
}

export interface DashboardMetrics {
  totalFollowers: number;
  totalEngagement: number;
  totalReach: number;
  growthRate: number;
  chartData: {
    labels: string[];
    datasets: {
      data: number[];
      color?: (opacity: number) => string;
    }[];
  };
}

export interface Subscription {
  id: string;
  plan: 'free' | 'basic' | 'pro' | 'enterprise';
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate?: string;
  autoRenew: boolean;
  features: string[];
  price: number;
  currency: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface Invoice {
  id: string;
  amount: number;
  currency: string;
  date: string;
  status: 'paid' | 'pending' | 'failed';
  pdfUrl?: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  MainTabs: undefined;
  CreatePost: undefined;
  ConnectAccounts: undefined;
  Payment: undefined;
  Subscription: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Calendar: undefined;
  Messages: undefined;
  Comments: undefined;
};
