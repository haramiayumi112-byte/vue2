// // 認証（モック）: ローカルストレージに currentUser を保存します

export interface User {
  userId: string
  name: string
  isAdmin: boolean
}

// // テストユーザー（あとでAPIに置き換える想定）
const MOCK_USERS = [
  { userId: 'admin', password: 'admin', name: '管理者', isAdmin: true },
  { userId: 'user1', password: 'password', name: '山田太郎', isAdmin: false },
  { userId: 'user2', password: 'password', name: '佐藤花子', isAdmin: false },
]

export function authenticate(userId: string, password: string): User | null {
  const user = MOCK_USERS.find((u) => u.userId === userId && u.password === password)
  if (!user) return null
  return { userId: user.userId, name: user.name, isAdmin: user.isAdmin }
}

export function getCurrentUser(): User | null {
  const userStr = localStorage.getItem('currentUser')
  return userStr ? (JSON.parse(userStr) as User) : null
}

export function setCurrentUser(user: User): void {
  localStorage.setItem('currentUser', JSON.stringify(user))
}

export function clearCurrentUser(): void {
  localStorage.removeItem('currentUser')
}
