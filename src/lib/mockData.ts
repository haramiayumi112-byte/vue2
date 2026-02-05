// // モックデータ（有給申請一覧）

// モックデータ管理

export interface PaidLeave {
  id: string;
  userId: string;
  userName: string;
  date: string;
  slot: 'FULL' | 'AM' | 'PM';
  days: number;
  status: 'approved' | 'pending' | 'rejected';
}

export interface PaidSummary {
  userId: string;
  userName: string;
  totalDays: number;
  usedDays: number;
  remainingDays: number;
  lastUpdated: string;
}

// 有給サマリーデータ
export const mockPaidSummaries: PaidSummary[] = [
  {
    userId: 'admin',
    userName: '管理者',
    totalDays: 20,
    usedDays: 5.5,
    remainingDays: 14.5,
    lastUpdated: '2026-01-15',
  },
  {
    userId: 'user1',
    userName: '山田太郎',
    totalDays: 20,
    usedDays: 8,
    remainingDays: 12,
    lastUpdated: '2026-01-20',
  },
  {
    userId: 'user2',
    userName: '佐藤花子',
    totalDays: 20,
    usedDays: 3,
    remainingDays: 17,
    lastUpdated: '2026-01-10',
  },
];

// 有給申請データ
export const mockPaidLeaves: PaidLeave[] = [
  {
    id: '1',
    userId: 'user1',
    userName: '山田太郎',
    date: '2026-02-10',
    slot: 'FULL',
    days: 1,
    status: 'approved',
  },
  {
    id: '2',
    userId: 'user1',
    userName: '山田太郎',
    date: '2026-02-11',
    slot: 'AM',
    days: 0.5,
    status: 'approved',
  },
  {
    id: '3',
    userId: 'user2',
    userName: '佐藤花子',
    date: '2026-02-15',
    slot: 'FULL',
    days: 1,
    status: 'pending',
  },
  {
    id: '4',
    userId: 'user1',
    userName: '山田太郎',
    date: '2026-02-20',
    slot: 'PM',
    days: 0.5,
    status: 'approved',
  },
  {
    id: '5',
    userId: 'admin',
    userName: '管理者',
    date: '2026-03-01',
    slot: 'FULL',
    days: 1,
    status: 'approved',
  },
];

// ユーザー別の有給取得
export function getPaidLeavesByUser(userId: string): PaidLeave[] {
  return mockPaidLeaves.filter((leave) => leave.userId === userId);
}

export function getPaidSummaryByUser(userId: string): PaidSummary | undefined {
  return mockPaidSummaries.find((summary) => summary.userId === userId);
}

export function getAllPaidSummaries(): PaidSummary[] {
  return mockPaidSummaries;
}

export function getAllPaidLeaves(): PaidLeave[] {
  return mockPaidLeaves;
}
