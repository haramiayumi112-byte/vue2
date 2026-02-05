// // ユーザーの有給情報（モック）

export interface UserPaidLeaveInfo {
  userId: string
  userName: string
  totalDays: number
  usedDays: number
  remainingDays: number
  mandatoryDeadline: string
  mandatoryUsedDays: number
  mandatoryRemainingDays: number
  lastUpdated?: string
}

const mockPaidLeaveInfo: UserPaidLeaveInfo[] = [
  {
    userId: 'admin',
    userName: '管理者',
    totalDays: 20,
    usedDays: 12,
    remainingDays: 8,
    mandatoryDeadline: '2026-03-31',
    mandatoryUsedDays: 5,
    mandatoryRemainingDays: 0,
    lastUpdated: '2026-02-01',
  },
  {
    userId: 'user1',
    userName: '山田太郎',
    totalDays: 20,
    usedDays: 3,
    remainingDays: 17,
    mandatoryDeadline: '2026-03-31',
    mandatoryUsedDays: 3,
    mandatoryRemainingDays: 2,
    lastUpdated: '2026-01-15',
  },
  {
    userId: 'user2',
    userName: '佐藤花子',
    totalDays: 15,
    usedDays: 1,
    remainingDays: 14,
    mandatoryDeadline: '2026-03-31',
    mandatoryUsedDays: 1,
    mandatoryRemainingDays: 4,
    lastUpdated: '2025-12-20',
  },
]

export function getPaidLeaveInfo(userId: string): UserPaidLeaveInfo | null {
  return mockPaidLeaveInfo.find((info) => info.userId === userId) || null
}

export function getAllPaidLeaveInfo(): UserPaidLeaveInfo[] {
  return mockPaidLeaveInfo
}
