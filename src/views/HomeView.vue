<template>
  <ContainerCard>
    <div v-if="!currentUser || !paidLeaveInfo" class="text-center" :style="{ color: 'var(--text-tertiary)' }">
      データを読み込めませんでした
    </div>

    <div v-else class="flex flex-col gap-4 md:gap-6">
      <!-- Title Row -->
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-2 md:pb-4">
        <div>
          <h1 :style="{ color: 'var(--text-primary)' }">有給休暇残日数</h1>
          <p class="text-xs md:text-sm mt-1" :style="{ color: 'var(--text-secondary)' }">
            {{ currentUser.name }}さんの有給情報
          </p>
        </div>
        <Button type="secondary" size="md" :icon="RefreshCw" iconPosition="left" @click="reload">
          更新
        </Button>
      </div>

      <!-- Summary Section -->
      <div class="grid grid-cols-3 gap-2 md:gap-4">
        <div class="p-2 md:p-4 rounded-xl md:rounded-2xl" :style="summaryCardStyle('linear-gradient(135deg, #d0ebff 0%, #a5d8ff 100%)')">
          <p class="text-[10px] md:text-sm font-medium leading-tight" :style="{ color: '#1864ab' }">付与日数</p>
          <p class="text-lg md:text-3xl font-bold mt-0.5 md:mt-1 leading-tight" :style="{ color: '#1971c2' }">
            {{ paidLeaveInfo.totalDays }}<span class="text-[10px] md:text-base font-normal ml-0.5 md:ml-1">日</span>
          </p>
        </div>

        <div class="p-2 md:p-4 rounded-xl md:rounded-2xl" :style="summaryCardStyle('linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%)')">
          <p class="text-[10px] md:text-sm font-medium leading-tight" :style="{ color: '#495057' }">使用日数</p>
          <p class="text-lg md:text-3xl font-bold mt-0.5 md:mt-1 leading-tight" :style="{ color: '#495057' }">
            {{ paidLeaveInfo.usedDays }}<span class="text-[10px] md:text-base font-normal ml-0.5 md:ml-1">日</span>
          </p>
        </div>

        <div class="p-2 md:p-4 rounded-xl md:rounded-2xl" :style="summaryCardStyle('linear-gradient(135deg, #d3f9d8 0%, #b2f2bb 100%)')">
          <p class="text-[10px] md:text-sm font-medium leading-tight" :style="{ color: '#2b8a3e' }">残日数</p>
          <p class="text-lg md:text-3xl font-bold mt-0.5 md:mt-1 leading-tight" :style="{ color: '#2f9e44' }">
            {{ paidLeaveInfo.remainingDays }}<span class="text-[10px] md:text-base font-normal ml-0.5 md:ml-1">日</span>
          </p>
        </div>
      </div>

      <!-- Records Table -->
      <div>
        <h2 class="mb-2 md:mb-3" :style="{ color: 'var(--text-primary)' }">取得履歴</h2>

        <Table :columns="columns" :data="records" emptyMessage="有給取得履歴がありません">
          <template #row="{ item, index }">
            <tr :style="{ background: index % 2 === 0 ? 'transparent' : 'rgba(0, 0, 0, 0.01)' }">
              <td class="px-2 md:px-4 py-2 md:py-3 font-medium text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)' }">
                {{ item.date }}
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 whitespace-nowrap">
                <span class="px-2 py-1 md:px-3 rounded-full text-[10px] md:text-sm font-medium whitespace-nowrap inline-block" :style="badgeStyle('#5c7cfa')">
                  {{ item.type }}
                </span>
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 whitespace-nowrap">
                <span class="px-2 py-1 md:px-3 rounded-full text-[10px] md:text-sm font-medium whitespace-nowrap inline-block" :style="badgeStyle(statusColor(item.status))">
                  {{ item.status }}
                </span>
              </td>
              <td class="px-2 md:px-4 py-2 md:py-3 text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-secondary)' }">
                {{ item.approver }}
              </td>
            </tr>
          </template>
        </Table>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-2 md:gap-3 pt-2">
        <RouterLink to="/paid-register" class="flex-1">
          <Button type="primary" size="lg" fullWidth>有給を申請する</Button>
        </RouterLink>
      </div>
    </div>
  </ContainerCard>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import { RouterLink } from 'vue-router'
import { RefreshCw } from 'lucide-vue-next'
import ContainerCard from '../components/ds/ContainerCard.vue'
import Table, { type TableColumn } from '../components/ds/Table.vue'
import Button from '../components/ds/Button.vue'
import { getCurrentUser } from '../lib/auth'
import { getPaidLeaveInfo } from '../lib/paidLeaveInfo'

// // ここはモック表示。APIができたらここを差し替え。
const currentUser = getCurrentUser()
const paidLeaveInfo = currentUser ? getPaidLeaveInfo(currentUser.userId) : null

type PaidLeaveRecord = { date: string; type: string; status: string; approver: string }

const records: PaidLeaveRecord[] = [
  { date: '2026-01-15', type: '全日', status: '承認済', approver: '管理者' },
  { date: '2026-01-20', type: '午前半休', status: '承認済', approver: '管理者' },
  { date: '2026-02-05', type: '全日', status: '申請中', approver: '-' },
]

const columns: TableColumn[] = [
  { key: 'date', label: '取得日', width: '28%' },
  { key: 'type', label: '区分', width: '22%' },
  { key: 'status', label: 'ステータス', width: '28%' },
  { key: 'approver', label: '承認者', width: '22%' },
]

const badgeStyle = (color: string): CSSProperties => ({
  background: 'var(--neu-base)',
  boxShadow: 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)',
  color,
})

const statusColor = (status: string) => (status === '承認済' ? '#2b8a3e' : status === '申請中' ? '#e67700' : '#6c757d')

const summaryCardStyle = (gradient: string): CSSProperties => ({
  background: gradient,
  boxShadow: 'var(--neu-shadow-sm)',
})

const reload = () => window.location.reload()
</script>
