'use client'

import { Trophy, Medal, Award, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AchievementBadgeProps {
  name: string
  badgeType: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'NFT'
  unlockedAt?: Date
  isActive?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function AchievementBadge({
  name,
  badgeType,
  unlockedAt,
  isActive = true,
  className,
  size = 'md',
}: AchievementBadgeProps) {
  const badgeConfigs = {
    BRONZE: {
      icon: Medal,
      color: 'achievement-badge bg-amber-600 text-amber-100',
      glow: 'shadow-amber-500/25',
    },
    SILVER: {
      icon: Award,
      color: 'achievement-badge bg-gray-400 text-gray-100',
      glow: 'shadow-gray-400/25',
    },
    GOLD: {
      icon: Trophy,
      color: 'achievement-badge bg-yellow-500 text-yellow-100',
      glow: 'shadow-yellow-500/25',
    },
    PLATINUM: {
      icon: Star,
      color: 'achievement-badge bg-slate-300 text-slate-900',
      glow: 'shadow-slate-300/25',
    },
    NFT: {
      icon: Star,
      color: 'achievement-badge bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      glow: 'shadow-purple-500/25',
    },
  }

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
  }

  const config = badgeConfigs[badgeType]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-full transition-all duration-200',
        config.color,
        sizeClasses[size],
        isActive ? config.glow : 'opacity-50',
        className
      )}
      title={`${name}${unlockedAt ? ` - Unlocked ${unlockedAt.toLocaleDateString()}` : ''}`}
    >
      <Icon size={size === 'sm' ? 12 : size === 'md' ? 16 : 20} />
      {badgeType === 'NFT' && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" />
      )}
    </div>
  )
}

