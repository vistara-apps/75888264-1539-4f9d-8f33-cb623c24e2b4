'use client'

import { useState } from 'react'
import { Plus, Target, TrendingUp, Users, Trophy, Settings } from 'lucide-react'
import { WalletConnectButton } from '@/components/ui/wallet-connect-button'
import { GoalCard } from '@/components/ui/goal-card'
import { AchievementBadge } from '@/components/ui/achievement-badge'
import { cn } from '@/lib/utils'

// Mock data for demonstration
const mockGoals = [
  {
    id: '1',
    name: 'ETH Den',
    targetAmount: 2.5,
    currentAmount: 1.8,
    deadline: new Date('2024-12-31'),
    goalType: 'LONG_TERM' as const,
    sharedWith: ['0x1234...5678'],
    isCompleted: false,
    isActive: true,
  },
  {
    id: '2',
    name: 'Emergency Fund',
    targetAmount: 5.0,
    currentAmount: 3.2,
    deadline: new Date('2024-06-30'),
    goalType: 'EMERGENCY' as const,
    sharedWith: [],
    isCompleted: false,
    isActive: true,
  },
  {
    id: '3',
    name: 'New Laptop',
    targetAmount: 1.2,
    currentAmount: 1.2,
    deadline: new Date('2024-03-15'),
    goalType: 'SHORT_TERM' as const,
    sharedWith: [],
    isCompleted: true,
    isActive: true,
  },
]

const mockAchievements = [
  {
    id: '1',
    name: 'First Goal',
    badgeType: 'BRONZE' as const,
    unlockedAt: new Date('2024-01-15'),
    isActive: true,
  },
  {
    id: '2',
    name: 'Streak Master',
    badgeType: 'GOLD' as const,
    unlockedAt: new Date('2024-02-01'),
    isActive: true,
  },
  {
    id: '3',
    name: 'Yield Champion',
    badgeType: 'NFT' as const,
    unlockedAt: new Date('2024-02-15'),
    isActive: true,
  },
]

export function Dashboard() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string>('')
  const [activeTab, setActiveTab] = useState<'goals' | 'social' | 'achievements'>('goals')

  const handleWalletConnect = (address: string) => {
    setIsWalletConnected(true)
    setWalletAddress(address)
  }

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false)
    setWalletAddress('')
  }

  const totalSaved = mockGoals.reduce((sum, goal) => sum + goal.currentAmount, 0)
  const totalTarget = mockGoals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const overallProgress = (totalSaved / totalTarget) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-primary">SavvyJar</h1>
              <span className="text-sm text-muted-foreground">Visual Crypto Savings Co-pilot</span>
            </div>

            <div className="flex items-center gap-4">
              <WalletConnectButton
                isConnected={isWalletConnected}
                address={walletAddress}
                onConnect={handleWalletConnect}
                onDisconnect={handleWalletDisconnect}
              />
              <button className="p-2 hover:bg-muted rounded-md transition-colors">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!isWalletConnected ? (
          <div className="text-center py-20">
            <Target className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Welcome to SavvyJar</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect your Base wallet to start your visual crypto savings journey.
              Set goals, automate transfers, earn yield, and gamify your saving experience.
            </p>
            <WalletConnectButton
              onConnect={handleWalletConnect}
              className="text-lg px-8 py-3"
            />
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Total Saved</h3>
                </div>
                <p className="text-2xl font-bold text-primary">{totalSaved.toFixed(2)} ETH</p>
                <p className="text-sm text-muted-foreground">
                  {overallProgress.toFixed(1)}% of total goals
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Active Goals</h3>
                </div>
                <p className="text-2xl font-bold text-accent">
                  {mockGoals.filter(g => g.isActive && !g.isCompleted).length}
                </p>
                <p className="text-sm text-muted-foreground">
                  {mockGoals.filter(g => g.isCompleted).length} completed
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <h3 className="font-semibold">Achievements</h3>
                </div>
                <p className="text-2xl font-bold text-yellow-500">
                  {mockAchievements.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Keep saving to unlock more!
                </p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-1 mb-6 bg-muted p-1 rounded-lg w-fit">
              {[
                { id: 'goals', label: 'My Goals', icon: Target },
                { id: 'social', label: 'Social Goals', icon: Users },
                { id: 'achievements', label: 'Achievements', icon: Trophy },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
                    activeTab === id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'goals' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">My Savings Goals</h2>
                  <button className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-primary-foreground px-4 py-2 rounded-md transition-colors">
                    <Plus size={16} />
                    Create Goal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockGoals.map((goal) => (
                    <GoalCard
                      key={goal.id}
                      {...goal}
                      onClick={() => console.log('Goal clicked:', goal.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Social Savings Goals</h2>
                  <button className="flex items-center gap-2 bg-accent hover:bg-accent-600 text-accent-foreground px-4 py-2 rounded-md transition-colors">
                    <Plus size={16} />
                    Create Social Goal
                  </button>
                </div>

                <div className="text-center py-20">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Social Goals Yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Create shared savings goals with friends and community members
                  </p>
                  <button className="bg-accent hover:bg-accent-600 text-accent-foreground px-6 py-3 rounded-md transition-colors">
                    Start Your First Social Goal
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Achievements</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {mockAchievements.map((achievement) => (
                    <div key={achievement.id} className="text-center">
                      <div className="flex justify-center mb-2">
                        <AchievementBadge {...achievement} size="lg" />
                      </div>
                      <h4 className="font-medium text-sm">{achievement.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {achievement.unlockedAt?.toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

