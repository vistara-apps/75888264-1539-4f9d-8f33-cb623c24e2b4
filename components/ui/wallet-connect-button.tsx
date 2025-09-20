'use client'

import { useState } from 'react'
import { Wallet, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WalletConnectButtonProps {
  onConnect?: (address: string) => void
  onDisconnect?: () => void
  isConnected?: boolean
  address?: string
  className?: string
  variant?: 'default' | 'outline'
}

export function WalletConnectButton({
  onConnect,
  onDisconnect,
  isConnected = false,
  address,
  className,
  variant = 'default',
}: WalletConnectButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleConnect = async () => {
    setIsLoading(true)
    try {
      // TODO: Implement Base Wallet connection
      // For now, simulate connection
      await new Promise(resolve => setTimeout(resolve, 1000))
      const mockAddress = '0x742d35Cc6634C0532925a3b844Bc454e4438f44e'
      onConnect?.(mockAddress)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDisconnect = () => {
    onDisconnect?.()
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const baseClasses = 'inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors duration-200'
  const variantClasses = {
    default: 'bg-primary hover:bg-primary-600 text-primary-foreground',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-primary-foreground',
  }

  return (
    <button
      onClick={isConnected ? handleDisconnect : handleConnect}
      disabled={isLoading}
      className={cn(
        baseClasses,
        variantClasses[variant],
        isLoading && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {isLoading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <Wallet size={16} />
      )}
      {isLoading ? (
        'Connecting...'
      ) : isConnected && address ? (
        formatAddress(address)
      ) : (
        'Connect Wallet'
      )}
    </button>
  )
}

