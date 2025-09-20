'use client'

import { useState } from 'react'
import { Target, Calendar, TrendingUp, Users } from 'lucide-react'
import { cn, formatCurrency, calculateProgress, getDaysUntilDeadline } from '@/lib/utils'
import { ProgressRing } from './progress-ring'

interface GoalCardProps {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline?: Date
  goalType: 'SHORT_TERM' | 'LONG_TERM' | 'EMERGENCY' | 'INVESTMENT'
  sharedWith?: string[]
  isCompleted?: boolean
  isActive?: boolean
  onClick?: () => void
  className?: string
}

export function GoalCard({
  id,
  name,
  targetAmount,
  currentAmount,
  deadline,
  goalType,
  sharedWith = [],
  isCompleted = false,
  isActive = true,
  onClick,
  className,
}: GoalCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const progress = calculateProgress(currentAmount, targetAmount)
  const daysLeft = deadline ? getDaysUntilDeadline(deadline) : null
  const isShared = sharedWith.length > 0

  const goalTypeColors = {
    SHORT_TERM: 'text-blue-400',
    LONG_TERM: 'text-green-400',
    EMERGENCY: 'text-red-400',
    INVESTMENT: 'text-purple-400',
  }

  const goalTypeLabels = {
    SHORT_TERM: 'Short Term',
    LONG_TERM: 'Long Term',
    EMERGENCY: 'Emergency',
    INVESTMENT: 'Investment',
  }

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'goal-card cursor-pointer transition-all duration-200',
        isCompleted && 'border-success-500 bg-success-500/10',
        isShared && 'border-accent-500/50',
        !isActive && 'opacity-50',
        isHovered && 'shadow-elevated scale-105',
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target size={20} className="text-primary" />
          <h3 className="font-semibold text-lg">{name}</h3>
        </div>
        {isShared && (
          <div className="flex items-center gap-1 text-accent">
            <Users size={16} />
            <span className="text-sm">{sharedWith.length}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-2xl font-bold text-primary">
            {formatCurrency(currentAmount)}
          </p>
          <p className="text-sm text-muted-foreground">
            of {formatCurrency(targetAmount)}
          </p>
        </div>
        <ProgressRing
          progress={progress}
          size={60}
          strokeWidth={4}
          className="text-primary"
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className={goalTypeColors[goalType]} />
          <span className={goalTypeColors[goalType]}>
            {goalTypeLabels[goalType]}
          </span>
        </div>
        {deadline && (
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">
              {daysLeft !== null
                ? daysLeft > 0
                  ? `${daysLeft} days left`
                  : 'Overdue'
                : 'No deadline'
              }
            </span>
          </div>
        )}
      </div>

      {isCompleted && (
        <div className="mt-4 p-2 bg-success-500/20 rounded-md">
          <p className="text-sm text-success-400 font-medium text-center">
            🎉 Goal Completed!
          </p>
        </div>
      )}
    </div>
  )
}

