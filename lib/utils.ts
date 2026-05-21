import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-TZ", {
    style: "currency",
    currency: "TZS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-TZ").format(num);
}

export function generateReferralCode(): string {
  return "TZN" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function getPackageColor(packageType: string): string {
  switch (packageType) {
    case "bronze": return "#cd7f32";
    case "silver": return "#c0c0c0";
    case "gold": return "#ffd700";
    case "diamond": return "#b9f2ff";
    default: return "#00ff88";
  }
}

export const PACKAGES = [
  {
    id: "bronze",
    name: "Bronze",
    price: 5000,
    speed: 1000,
    color: "from-orange-600 to-amber-700",
    icon: "Shield",
    benefits: ["1,000 TZS/hour", "Basic Support", "Daily Claims"],
  },
  {
    id: "silver",
    name: "Silver",
    price: 10000,
    speed: 3000,
    color: "from-gray-400 to-gray-300",
    icon: "Zap",
    benefits: ["3,000 TZS/hour", "Priority Support", "Daily Claims", "5% Bonus"],
  },
  {
    id: "gold",
    name: "Gold",
    price: 20000,
    speed: 7000,
    color: "from-yellow-500 to-amber-400",
    icon: "Crown",
    benefits: ["7,000 TZS/hour", "VIP Support", "Daily Claims", "10% Bonus", "Spin Wheel"],
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 50000,
    speed: 15000,
    color: "from-cyan-400 to-blue-500",
    icon: "Gem",
    benefits: ["15,000 TZS/hour", "24/7 Support", "Daily Claims", "15% Bonus", "Spin Wheel", "VIP Badge"],
  },
];

export const WITHDRAWAL_METHODS = [
  { id: "mpesa", name: "M-Pesa", icon: "Smartphone", color: "text-green-500" },
  { id: "airtel", name: "Airtel Money", icon: "Phone", color: "text-red-500" },
  { id: "tigo", name: "Tigo Pesa", icon: "Wallet", color: "text-blue-500" },
];


// ============================================
// SOCIAL SYSTEM UTILITIES
// ============================================

export const FRIEND_SUBSCRIPTION_PRICE = 2000; // TZS monthly
export const SECURITY_CLAIM_WEEKLY_PRICE = 5000; // TZS weekly
export const SECURITY_CLAIM_DURATION = 7; // days
export const MIN_REFERRALS_FOR_FRIENDS = 1; // per 30 days
export const MIN_REFERRALS_FOR_SECURITY = 3; // per 30 days

export const SECURITY_UNLOCK_DURATIONS: Record<number, number> = {
  3: 30,   // 3 referrals = 1 month
  6: 60,   // 6 referrals = 2 months
  9: 90,   // 9 referrals = 3 months
};

export const FRIEND_CLAIM_SPLIT = {
  owner: 0.70,
  friend: 0.30,
};

export function getSecurityUnlockDuration(referrals: number): number {
  if (referrals >= 9) return SECURITY_UNLOCK_DURATIONS[9];
  if (referrals >= 6) return SECURITY_UNLOCK_DURATIONS[6];
  if (referrals >= 3) return SECURITY_UNLOCK_DURATIONS[3];
  return 0;
}

export function formatTimeRemaining(ms: number): string {
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function getOnlineStatusColor(lastActive: Date): string {
  const diff = Date.now() - lastActive.getTime();
  if (diff < 5 * 60 * 1000) return "bg-green-400"; // online (< 5 min)
  if (diff < 30 * 60 * 1000) return "bg-yellow-400"; // away (< 30 min)
  return "bg-gray-500"; // offline
}

export const SOCIAL_NOTIFICATION_ICONS: Record<string, string> = {
  friend_request: "UserPlus",
  friend_accepted: "UserCheck",
  friend_removed: "UserX",
  friend_online: "Wifi",
  friend_claimed_yours: "AlertTriangle",
  you_claimed_friend: "Gift",
  auto_claim_success: "ShieldCheck",
  security_expiring: "Clock",
  security_expired: "ShieldOff",
  subscription_due: "CreditCard",
};

export const MOCK_FRIENDS = [
  {
    id: "f1", userId: "u1", friendId: "u2", friendName: "Alice Joseph",
    friendUsername: "alice_j", friendPackage: "gold", friendMiningSpeed: 7000,
    isOnline: true, lastActive: new Date(), createdAt: new Date(),
    canClaimForFriend: true, friendClaimableAmount: 12500, friendClaimReady: true,
  },
  {
    id: "f2", userId: "u1", friendId: "u3", friendName: "Bob Mwinyi",
    friendUsername: "bob_m", friendPackage: "silver", friendMiningSpeed: 3000,
    isOnline: false, lastActive: new Date(Date.now() - 15 * 60 * 1000), createdAt: new Date(),
    canClaimForFriend: false, friendClaimableAmount: 0, friendClaimReady: false,
  },
  {
    id: "f3", userId: "u1", friendId: "u4", friendName: "Caroline John",
    friendUsername: "caro_j", friendPackage: "diamond", friendMiningSpeed: 15000,
    isOnline: true, lastActive: new Date(), createdAt: new Date(),
    canClaimForFriend: true, friendClaimableAmount: 34200, friendClaimReady: true,
  },
];

export const MOCK_FRIEND_REQUESTS = [
  {
    id: "fr1", senderId: "u5", senderName: "David Kato", senderUsername: "david_k",
    senderPackage: "diamond", receiverId: "u1", status: "pending" as const,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "fr2", senderId: "u6", senderName: "Emma Wilson", senderUsername: "emma_w",
    senderPackage: "gold", receiverId: "u1", status: "pending" as const,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
];

export const MOCK_SOCIAL_NOTIFICATIONS = [
  {
    id: "sn1", userId: "u1", type: "friend_request" as const,
    title: "New Friend Request", message: "David Kato wants to be your friend",
    relatedUserId: "u5", relatedUserName: "David Kato", read: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
  },
  {
    id: "sn2", userId: "u1", type: "friend_claimed_yours" as const,
    title: "Friend Claimed Your Reward!", message: "Alice claimed 3,750 TZS from your mining",
    relatedUserId: "u2", relatedUserName: "Alice Joseph", read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "sn3", userId: "u1", type: "security_expiring" as const,
    title: "Security Claim Expiring", message: "Your security claim expires in 24 hours. Renew now!",
    read: false, createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
];

export const MOCK_SECURITY_CLAIM = {
  id: "sc1", userId: "u1", isActive: true,
  purchasedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  expiresAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
  autoClaimEnabled: true, weeklyPrice: 5000,
  unlockDuration: 30, referralsInPeriod: 4, renewalCount: 2,
};

export const MOCK_FRIEND_SUBSCRIPTION = {
  id: "fs1", userId: "u1", isActive: true,
  price: 2000, period: "monthly" as const,
  purchasedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  expiresAt: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
  referralsThisPeriod: 2, lastReferralDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
};
