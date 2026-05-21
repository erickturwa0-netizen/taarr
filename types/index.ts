export interface User {
  uid: string;
  fullName: string;
  username: string;
  email: string;
  phoneNumber: string;
  photoURL?: string;
  role: "user" | "manager" | "super_admin";
  balance: number;
  withdrawableBalance: number;
  referralEarnings: number;
  totalMined: number;
  miningSpeed: number;
  packageType: "free" | "bronze" | "silver" | "gold" | "diamond";
  referralCode: string;
  referredBy?: string;
  createdAt: Date;
  lastClaimAt?: Date;
  isBanned: boolean;
  kycVerified: boolean;
  vipLevel: number;
  dailyStreak: number;
}

export interface MiningSession {
  id: string;
  userId: string;
  speed: number;
  packageType: string;
  startedAt: Date;
  lastClaimAt: Date;
  totalEarned: number;
  isActive: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  type: "recharge" | "withdrawal" | "mining" | "referral" | "bonus";
  amount: number;
  status: "pending" | "approved" | "rejected";
  method?: string;
  packageName?: string;
  phoneNumber?: string;
  screenshotUrl?: string;
  createdAt: Date;
  processedAt?: Date;
  processedBy?: string;
  notes?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: "info" | "warning" | "promotion";
  createdAt: Date;
  active: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: Date;
}

export interface Referral {
  id: string;
  referrerId: string;
  referredId: string;
  referredName: string;
  commission: number;
  createdAt: Date;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  speed: number;
  color: string;
  icon: string;
  benefits: string[];
}

export interface AdminStats {
  totalUsers: number;
  totalDeposits: number;
  totalWithdrawals: number;
  pendingRecharges: number;
  pendingWithdrawals: number;
  activeMiners: number;
  dailyRevenue: number;
  weeklyRevenue: number;
}


// ============================================
// SOCIAL SYSTEM TYPES
// ============================================

export interface Friend {
  id: string;
  userId: string;
  friendId: string;
  friendName: string;
  friendUsername: string;
  friendAvatar?: string;
  friendPackage: string;
  friendMiningSpeed: number;
  isOnline: boolean;
  lastActive: Date;
  createdAt: Date;
  canClaimForFriend: boolean;
  friendClaimableAmount: number;
  friendClaimReady: boolean;
}

export interface FriendRequest {
  id: string;
  senderId: string;
  senderName: string;
  senderUsername: string;
  senderAvatar?: string;
  senderPackage: string;
  receiverId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: Date;
  respondedAt?: Date;
}

export interface FriendActivity {
  id: string;
  userId: string;
  userName: string;
  type: "claim" | "upgrade" | "referral" | "login" | "friend_claimed";
  message: string;
  amount?: number;
  createdAt: Date;
}

export interface SocialNotification {
  id: string;
  userId: string;
  type: "friend_request" | "friend_accepted" | "friend_removed" | "friend_online" |
        "friend_claimed_yours" | "you_claimed_friend" | "auto_claim_success" |
        "security_expiring" | "security_expired" | "subscription_due";
  title: string;
  message: string;
  relatedUserId?: string;
  relatedUserName?: string;
  read: boolean;
  createdAt: Date;
}

// ============================================
// SECURITY CLAIM TYPES
// ============================================

export interface SecurityClaim {
  id: string;
  userId: string;
  isActive: boolean;
  purchasedAt: Date;
  expiresAt: Date;
  autoClaimEnabled: boolean;
  weeklyPrice: number;
  unlockDuration: number; // in days
  referralsInPeriod: number;
  renewalCount: number;
}

export interface AutoClaimLog {
  id: string;
  userId: string;
  amount: number;
  claimedAt: Date;
  method: "auto" | "manual" | "friend";
  friendId?: string;
  friendName?: string;
}

export interface ClaimLog {
  id: string;
  ownerId: string;
  ownerName: string;
  claimerId?: string;
  claimerName?: string;
  amount: number;
  ownerShare: number;
  claimerShare: number;
  claimedBy: "owner" | "friend" | "auto";
  createdAt: Date;
}

export interface FriendSubscription {
  id: string;
  userId: string;
  isActive: boolean;
  price: number;
  period: "monthly";
  purchasedAt: Date;
  expiresAt: Date;
  referralsThisPeriod: number;
  lastReferralDate?: Date;
}
