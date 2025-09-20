import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createTransactionSchema = z.object({
  userId: z.string(),
  goalId: z.string().optional(),
  amount: z.number().positive('Amount must be positive'),
  type: z.enum(['DEPOSIT', 'WITHDRAWAL', 'ROUNDUP', 'SCHEDULED', 'YIELD', 'SOCIAL_CONTRIBUTION']),
  description: z.string().optional(),
  onChainTxHash: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const goalId = searchParams.get('goalId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const where: any = { userId }

    if (goalId) {
      where.goalId = goalId
    }

    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        goal: {
          select: {
            name: true,
            goalType: true,
          },
        },
      },
      orderBy: { timestamp: 'desc' },
      take: limit,
      skip: offset,
    })

    const total = await prisma.transaction.count({ where })

    return NextResponse.json({
      transactions,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error('Failed to fetch transactions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createTransactionSchema.parse(body)

    // Start a transaction to ensure data consistency
    const result = await prisma.$transaction(async (tx) => {
      // Create the transaction
      const transaction = await tx.transaction.create({
        data: {
          userId: validatedData.userId,
          goalId: validatedData.goalId,
          amount: validatedData.amount,
          type: validatedData.type,
          description: validatedData.description,
          onChainTxHash: validatedData.onChainTxHash,
        },
      })

      // Update goal current amount if it's a deposit
      if (validatedData.goalId && (validatedData.type === 'DEPOSIT' || validatedData.type === 'ROUNDUP' || validatedData.type === 'SOCIAL_CONTRIBUTION')) {
        await tx.goal.update({
          where: { id: validatedData.goalId },
          data: {
            currentAmount: {
              increment: validatedData.amount,
            },
          },
        })
      }

      // Update goal current amount if it's a withdrawal
      if (validatedData.goalId && validatedData.type === 'WITHDRAWAL') {
        await tx.goal.update({
          where: { id: validatedData.goalId },
          data: {
            currentAmount: {
              decrement: validatedData.amount,
            },
          },
        })
      }

      return transaction
    })

    return NextResponse.json({ transaction: result }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Failed to create transaction:', error)
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}

