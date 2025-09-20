# SavvyJar - Visual Crypto Savings Co-pilot

A comprehensive Next.js Base Mini App that revolutionizes crypto savings with automated goal-based saving, yield optimization, gamification, and social features.

## 🚀 Features

### Core Features
- **Goal-Based Savings**: Set short-term and long-term savings goals with visual progress tracking
- **Automated Transfers**: Round-up transactions and scheduled transfers to savings goals
- **Yield Optimization**: Automatically deploy saved funds into DeFi protocols for passive income
- **Gamified Experience**: Saving streaks, experience levels, unlockable badges, and NFT rewards
- **Social Savings Goals**: Create shared savings goals with friends and community leaderboards
- **AI Savings Coach**: Personalized recommendations and nudges for optimal saving strategies

### Technical Features
- **Base Wallet Integration**: Seamless wallet connection and transaction management
- **Farcaster Frames**: In-frame interactions for goal progress and social features
- **DeFi Protocol Integration**: Support for Aave, Compound, and other yield-generating protocols
- **Smart Contracts**: On-chain pledges and verifiable milestones for social goals
- **Real-time Analytics**: Comprehensive dashboard with savings progress and yield performance

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Blockchain**: Base Network, Ethereum
- **Wallet**: Base Wallet SDK
- **Social**: Farcaster Hub API
- **DeFi**: Aave, Compound, Lido protocols
- **State Management**: TanStack Query (React Query)
- **UI Components**: Radix UI, Lucide Icons

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Base Wallet
- Farcaster account (optional, for social features)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/75888264-1539-4f9d-8f33-cb623c24e2b4.git
   cd savvyjar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration values.

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
savvyjar/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── goals/                # Goal management
│   │   ├── transactions/         # Transaction handling
│   │   ├── yield/                # Yield optimization
│   │   └── social-goals/         # Social features
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── ui/                       # Reusable UI components
│   ├── dashboard/                # Dashboard components
│   └── providers.tsx             # React context providers
├── lib/                          # Utility libraries
│   ├── prisma.ts                 # Database client
│   ├── utils.ts                  # Helper functions
│   ├── design-tokens.ts          # Design system tokens
│   └── wallet/                   # Wallet integration
├── prisma/                       # Database schema
│   └── schema.prisma
└── public/                       # Static assets
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | SQLite database URL | Yes |
| `NEXT_PUBLIC_BASE_RPC_URL` | Base network RPC URL | Yes |
| `NEXT_PUBLIC_FARCASTER_HUB_URL` | Farcaster Hub API URL | No |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `NEXTAUTH_URL` | NextAuth URL | Yes |

### Database Schema

The application uses the following main entities:

- **User**: Wallet address, Farcaster ID, subscription status
- **Goal**: Savings goals with target amounts and deadlines
- **Transaction**: All financial transactions and transfers
- **Achievement**: Unlocked badges and rewards
- **SocialGoal**: Community savings goals
- **YieldPosition**: DeFi yield farming positions

## 🎯 Usage

### Connecting a Wallet
1. Click "Connect Wallet" on the dashboard
2. Approve the connection in your Base Wallet
3. Your wallet address will be displayed

### Creating a Savings Goal
1. Navigate to the "Goals" tab
2. Click "Create New Goal"
3. Enter goal details (name, target amount, deadline)
4. Configure automated transfers (round-up or scheduled)
5. Optionally enable smart deployment to yield protocols

### Setting Up Automated Savings
1. Configure round-up rules for transactions
2. Set up scheduled transfers
3. Enable yield optimization for passive income
4. Monitor progress on the dashboard

### Social Features
1. Create shared savings goals with friends
2. Invite participants via wallet address or Farcaster ID
3. Track community progress and leaderboards
4. Earn social achievement badges

## 🔐 Security

- All transactions are verified on-chain
- Smart contract interactions use audited protocols
- User funds remain in their control at all times
- API endpoints include proper validation and error handling

## 📊 Analytics & Monitoring

The application provides comprehensive analytics including:
- Savings progress tracking
- Yield performance metrics
- Transaction history
- Achievement progress
- Social goal participation

## 🚀 Deployment

### Production Deployment
1. Set up production database (PostgreSQL recommended)
2. Configure environment variables
3. Build the application:
   ```bash
   npm run build
   ```
4. Deploy to Vercel, Netlify, or your preferred platform

### Smart Contract Deployment
For social goals functionality:
1. Deploy the SocialGoalPool contract to Base network
2. Update contract addresses in environment variables
3. Configure Gnosis Safe for multisig control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Join our Discord community
- Check the documentation

## 🎉 Acknowledgments

- Base ecosystem for the amazing infrastructure
- Farcaster for social features
- DeFi protocols for yield opportunities
- The crypto community for inspiration

---

**SavvyJar** - Making crypto savings visual, automated, and fun! 🚀💰

