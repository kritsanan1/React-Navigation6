import { create } from 'zustand';
import { User, SocialAccount, Post, Message, Comment, DashboardMetrics, Subscription, PaymentMethod } from '../types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  socialAccounts: SocialAccount[];
  posts: Post[];
  messages: Message[];
  comments: Comment[];
  dashboardMetrics: DashboardMetrics | null;
  subscription: Subscription | null;
  paymentMethods: PaymentMethod[];
  
  setUser: (user: User | null) => void;
  setAuthenticated: (status: boolean) => void;
  setLoading: (status: boolean) => void;
  setSocialAccounts: (accounts: SocialAccount[]) => void;
  addSocialAccount: (account: SocialAccount) => void;
  removeSocialAccount: (accountId: string) => void;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  setMessages: (messages: Message[]) => void;
  markMessageAsRead: (messageId: string) => void;
  setComments: (comments: Comment[]) => void;
  moderateComment: (commentId: string) => void;
  setDashboardMetrics: (metrics: DashboardMetrics) => void;
  setSubscription: (subscription: Subscription) => void;
  setPaymentMethods: (methods: PaymentMethod[]) => void;
  addPaymentMethod: (method: PaymentMethod) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  socialAccounts: [],
  posts: [],
  messages: [],
  comments: [],
  dashboardMetrics: null,
  subscription: null,
  paymentMethods: [],

  setUser: (user) => set({ user }),
  setAuthenticated: (status) => set({ isAuthenticated: status }),
  setLoading: (status) => set({ isLoading: status }),
  
  setSocialAccounts: (accounts) => set({ socialAccounts: accounts }),
  addSocialAccount: (account) => 
    set((state) => ({ socialAccounts: [...state.socialAccounts, account] })),
  removeSocialAccount: (accountId) =>
    set((state) => ({
      socialAccounts: state.socialAccounts.filter((acc) => acc.id !== accountId),
    })),

  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [...state.posts, post] })),
  updatePost: (postId, updates) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, ...updates } : post
      ),
    })),
  deletePost: (postId) =>
    set((state) => ({
      posts: state.posts.filter((post) => post.id !== postId),
    })),

  setMessages: (messages) => set({ messages }),
  markMessageAsRead: (messageId) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === messageId ? { ...msg, isRead: true } : msg
      ),
    })),

  setComments: (comments) => set({ comments }),
  moderateComment: (commentId) =>
    set((state) => ({
      comments: state.comments.map((comment) =>
        comment.id === commentId ? { ...comment, isModerated: true } : comment
      ),
    })),

  setDashboardMetrics: (metrics) => set({ dashboardMetrics: metrics }),
  setSubscription: (subscription) => set({ subscription }),
  setPaymentMethods: (methods) => set({ paymentMethods: methods }),
  addPaymentMethod: (method) =>
    set((state) => ({ paymentMethods: [...state.paymentMethods, method] })),

  logout: () => set({
    user: null,
    isAuthenticated: false,
    socialAccounts: [],
    posts: [],
    messages: [],
    comments: [],
    dashboardMetrics: null,
    subscription: null,
    paymentMethods: [],
  }),
}));
