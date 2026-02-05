<template>
  <ContainerCard>
    <div v-if="!currentUser"></div>

    <div v-else class="flex flex-col gap-6">
      <h1 :style="{ color: 'var(--text-primary)' }">有給登録</h1>

      <!-- Success Message -->
      <Alert v-if="successMessage.length" tone="success" withIcon>
        <p v-for="(m, idx) in successMessage" :key="idx">{{ m }}</p>
      </Alert>

      <!-- Search Section (管理者のみ) -->
      <div v-if="currentUser.isAdmin" class="p-6 rounded-2xl" :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
        <h3 class="mb-4" :style="{ color: 'var(--text-primary)' }">検索条件</h3>
        <div class="flex flex-wrap gap-3">
          <div class="min-w-[220px] flex-1">
            <Select
              :options="userOptions"
              v-model="searchUserId"
              placeholder="ユーザーを選択"
              size="md"
            />
          </div>
          <Button type="primary" size="md">検索</Button>
          <RouterLink to="/paid-manual">
            <Button type="secondary" size="md" :icon="Plus" iconPosition="left">手動登録</Button>
          </RouterLink>
        </div>
      </div>

      <!-- CSV Upload Section -->
      <div class="p-6 rounded-2xl" :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
        <h3 class="mb-3" :style="{ color: 'var(--text-primary)' }">CSVアップロード</h3>
        <div class="flex items-center gap-3">
          <Button type="secondary" size="md" :icon="Upload" iconPosition="left" @click="handleCSVUpload">
            CSVファイルを選択
          </Button>
          <p class="text-sm" :style="{ color: 'var(--text-tertiary)' }">ファイル形式: CSV (ユーザーID, 日付, 区分)</p>
        </div>
      </div>

      <!-- Table -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <p :style="{ color: 'var(--text-secondary)' }">
            {{ filteredLeaves.length }}件の申請
            <template v-if="selectedLeaves.length"> ({{ selectedLeaves.length }}件選択中)</template>
          </p>
          <Button
            v-if="selectedLeaves.length"
            type="danger"
            size="md"
            :icon="Trash2"
            iconPosition="left"
 @click="handleBulkDelete"
          >
            選択した項目を削除
          </Button>
        </div>

        <DsTable :columns="columns" :data="filteredLeaves" emptyMessage="有給申請がありません">
          <template #row="{ item: leave, index }">
            <tr :key="leave.id" :style="{ background: index % 2 === 0 ? 'transparent' : 'rgba(0, 0, 0, 0.01)' }">
              <td class="px-2 md:px-4 py-2 md:py-3">
                <div class="flex items-center justify-center">
                  <input
                    type="checkbox"
                    class="cursor-pointer"
                    :checked="selectedLeaves.includes(leave.id)"
                    @change="() => toggleSelect(leave.id)"
                    :style="checkboxStyle(selectedLeaves.includes(leave.id))"
                  />
                </div>
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 font-medium text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)' }">
                {{ leave.date }}
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 text-[10px] md:text-sm" :style="{ color: 'var(--text-secondary)' }">
                <div class="flex flex-col gap-0.5">
                  <span class="font-mono text-[9px] md:text-xs whitespace-nowrap" :style="{ color: 'var(--text-tertiary)' }">{{ leave.userId }}</span>
                  <span class="whitespace-nowrap">{{ leave.userName }}</span>
                </div>
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 whitespace-nowrap">
                <span class="px-2 md:px-3 py-1 rounded-full text-[10px] md:text-sm font-medium whitespace-nowrap inline-block" :style="badgeStyle('var(--primary-500)')">
                  {{ slotLabel(leave.slot) }}
                </span>
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 whitespace-nowrap">
                <span class="px-2 md:px-3 py-1 rounded-full text-[10px] md:text-sm font-medium whitespace-nowrap inline-block" :style="badgeStyle(statusColor(leave.status))">
                  {{ statusLabel(leave.status) }}
                </span>
              </td>
              <td class="px-4 py-3">
                <Button type="danger" size="sm" :icon="Trash2" iconPosition="left">
                  <span class="hidden md:inline">削除</span>
                </Button>
              </td>
            </tr>
          </template>
        </DsTable>
      </div>
    </div>
  </ContainerCard>
</template>

<script setup lang="ts">
import { computed, ref, type CSSProperties } from 'vue'
import { RouterLink } from 'vue-router'
import ContainerCard from '../components/ds/ContainerCard.vue'
import Button from '../components/ds/Button.vue'
import Select from '../components/ds/Select.vue'
import DsTable from '../components/ds/Table.vue'
import Alert from '../components/ds/Alert.vue'
import { getCurrentUser } from '../lib/auth'
import { getAllPaidLeaves, getPaidLeavesByUser, type PaidLeave } from '../lib/mockData'
import { Upload, Plus, Trash2 } from 'lucide-vue-next'

// // 画面状態
const currentUser = getCurrentUser()
const searchUserId = ref('')
const selectedLeaves = ref<string[]>([])
const successMessage = ref<string[]>([])

// // 管理者は全員、一般は自分のみ
const allLeaves = computed(() => (currentUser?.isAdmin ? getAllPaidLeaves() : getPaidLeavesByUser(currentUser!.userId)))

// // 検索フィルター
const filteredLeaves = computed(() =>
  allLeaves.value.filter((leave) => {
    if (!searchUserId.value) return true
    return leave.userId.includes(searchUserId.value) || leave.userName.includes(searchUserId.value)
  }),
)

const toggleSelect = (leaveId: string) => {
  const set = new Set(selectedLeaves.value)
  if (set.has(leaveId)) set.delete(leaveId)
  else set.add(leaveId)
  selectedLeaves.value = [...set]
}

const handleBulkDelete = () => {
  if (!selectedLeaves.value.length) return
  successMessage.value = [`${selectedLeaves.value.length}件の有給申請を削除しました`]
  selectedLeaves.value = []
  setTimeout(() => (successMessage.value = []), 3000)
}

const handleCSVUpload = () => {
  successMessage.value = ['CSVファイルから3件の有給申請を登録しました']
  setTimeout(() => (successMessage.value = []), 3000)
}

// // 管理者用のユーザー選択
const userOptions = [
  { value: '', label: 'すべてのユーザー' },
  { value: 'user1', label: 'user1 - 山田太郎' },
  { value: 'user2', label: 'user2 - 佐藤花子' },
  { value: 'admin', label: 'admin - 管理者' },
]

// // テーブル定義
const columns = [
  { key: 'checkbox', label: '', width: '50px' },
  { key: 'date', label: '取得日', width: '20%' },
  { key: 'user', label: 'ユーザー', width: '25%' },
  { key: 'type', label: '区分', width: '15%' },
  { key: 'status', label: 'ステータス', width: '20%' },
  { key: 'actions', label: '操作', width: '20%' },
]

const checkboxStyle = (selected: boolean): CSSProperties => ({
  width: '20px',
  height: '20px',
  borderRadius: '6px',
  background: 'var(--neu-base)',
  boxShadow: selected ? 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)' : 'var(--neu-shadow-sm)',
  cursor: 'pointer',
})

const badgeStyle = (color: string): CSSProperties => ({
  background: 'var(--neu-base)',
  boxShadow: 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)',
  color,
})

const slotLabel = (slot: PaidLeave['slot']) => (slot === 'FULL' ? '終日' : slot === 'AM' ? '午前' : '午後')
const statusLabel = (status: PaidLeave['status']) => (status === 'approved' ? '承認済' : status === 'pending' ? '申請中' : '却下')
const statusColor = (status: PaidLeave['status']) => (status === 'approved' ? 'var(--success-500)' : status === 'pending' ? 'var(--warning-500)' : 'var(--danger-500)')
</script>
