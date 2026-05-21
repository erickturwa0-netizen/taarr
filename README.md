# TANZAMINE - Premium Tanzanian Mining Investment Platform

A full-stack Next.js 15 application for Tanzanian mining investment with M-Pesa integration, real-time mining dashboard, and comprehensive admin panel.

## Features

### User Features
- **Premium Dark UI** - Luxury fintech design with glassmorphism, neon glows, and smooth animations
- **Real-Time Mining** - Live mining counter with animated rings and 3-hour claim system
- **M-Pesa Integration** - Deposit via M-Pesa Tanzania (0765425999)
- **Package System** - Bronze (5K), Silver (10K), Gold (20K), Diamond (50K)
- **Withdrawal System** - M-Pesa, Airtel Money, Tigo Pesa (min 10K TZS)
- **Referral Program** - 10% commission with team leaderboard
- **KYC Verification** - ID upload system
- **PWA Support** - Installable mobile app experience

### Admin Features
- **Dashboard Analytics** - Charts, revenue stats, active miners
- **User Management** - Search, ban/unban, edit balances
- **Recharge Management** - Approve/reject with screenshot verification
- **Withdrawal Management** - Process withdrawal requests
- **Announcement System** - Push notifications and alerts
- **Content Management** - Edit packages, prices, bonuses

## Tech Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Framer Motion
- Firebase (Auth, Firestore, Storage, FCM)
- Zustand (State Management)
- Recharts (Charts)
- Lucide React (Icons)

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase
Create `.env.local` from `.env.example` and add your Firebase credentials:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

## Admin Access

- **Super Admin**: admin@tanzamine.com / Admin@2026
- **Manager**: manager@tanzamine.com / Manager@2026

## Project Structure

```
tanzamine/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── auth/
│   │   ├── login/page.tsx       # User login
│   │   ├── register/page.tsx    # User registration
│   │   └── forgot-password/     # Password reset
│   ├── dashboard/page.tsx       # User dashboard
│   ├── recharge/page.tsx        # Package purchase
│   ├── withdraw/page.tsx        # Withdrawal requests
│   ├── team/page.tsx            # Referral system
│   ├── profile/page.tsx         # User profile
│   └── admin/
│       ├── login/page.tsx       # Admin login
│       └── dashboard/page.tsx    # Admin panel
├── components/                   # Shared components
├── lib/
│   ├── firebase.ts              # Firebase config
│   ├── store.ts                 # Zustand store
│   └── utils.ts                 # Utilities
├── types/
│   └── index.ts                 # TypeScript types
├── public/
│   └── manifest.json            # PWA manifest
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Firebase Collections

- `users` - User profiles and balances
- `transactions` - All financial transactions
- `withdrawals` - Withdrawal requests
- `recharges` - Recharge/deposit requests
- `announcements` - System announcements
- `notifications` - User notifications
- `miningSessions` - Active mining data
- `referrals` - Referral relationships
- `adminLogs` - Admin activity logs

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## Security Notes

- All routes should be protected with Firebase Auth middleware
- Admin routes require role verification (super_admin or manager)
- Implement Firebase Security Rules for Firestore and Storage
- Enable email verification for new registrations
- Use HTTPS in production
- Validate all form inputs with Zod

## License

Proprietary - TANZAMINE Platform
