<template>
  <ContainerCard>
    <div class="flex flex-col gap-6">
      <!-- Title -->
      <div>
        <h1 :style="{ color: 'var(--text-primary)' }">勤怠修正一括申請</h1>
        <p class="text-sm mt-1" :style="{ color: 'var(--text-secondary)' }">
          月次の勤怠データを一括で修正できます
        </p>
      </div>

      <!-- Success Message -->
      <Alert v-if="successMessage.length" tone="success" withIcon closable @close="successMessage = []">
        <p v-for="(msg, idx) in successMessage" :key="idx">{{ msg }}</p>
      </Alert>

      <!-- Month Navigation -->
      <div
        class="p-6 rounded-2xl"
        :style="{ background: 'linear-gradient(135deg, #d0ebff 0%, #a5d8ff 100%)', boxShadow: 'var(--neu-shadow-sm)' }"
      >
        <div class="flex items-center justify-between">
          <Button type="secondary" size="md" :icon="ChevronLeft" iconPosition="left" @click="handlePrevMonth">
            前月
          </Button>

          <div class="text-center">
            <p class="text-2xl font-bold" :style="{ color: '#1864ab' }">{{ year }}年{{ month }}月</p>
            <p class="text-sm mt-1 flex items-center gap-1 justify-center" :style="{ color: '#1971c2' }">
              <AlertCircle class="w-4 h-4" />
              入力締切: {{ deadline }}
            </p>
          </div>

          <Button type="secondary" size="md" :icon="ChevronRight" iconPosition="right" @click="handleNextMonth">
            次月
          </Button>
        </div>
      </div>

      <!-- Calendar Table -->
      <div>
        <h2 class="mb-3" :style="{ color: 'var(--text-primary)' }">勤怠カレンダー</h2>
        <div class="overflow-hidden" :style="tableStyle">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '15%' }">
                    日付
                  </th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '25%' }">
                    勤怠区分
                  </th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '60%' }">
                    備考
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(record, index) in calendar" :key="record.date" :style="{ background: rowBgColor(record, index) }">
                  <td class="px-2 md:px-4 py-2 md:py-3">
                    <div class="flex items-center gap-1 md:gap-2">
                      <span class="font-medium text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)' }">
                        {{ record.date.substring(5) }}
                      </span>
                      <span
                        class="text-[9px] md:text-sm whitespace-nowrap"
                        :style="{
                          color: record.isHoliday
                            ? 'var(--danger-500)'
                            : isWeekend(record)
                            ? 'var(--primary-500)'
                            : 'var(--text-secondary)',
                        }"
                      >
                        ({{ record.dayOfWeek }})
                      </span>
                      <span v-if="record.isHoliday" class="text-[9px] md:text-xs whitespace-nowrap" :style="{ color: 'var(--danger-500)' }">
                        {{ record.holidayName }}
                      </span>
                    </div>
                  </td>

                  <td class="px-2 md:px-4 py-2 md:py-3">
                    <Select
                      :options="attendanceTypeOptions"
                      v-model="record.type"
                      placeholder="勤怠区分"
                      size="md"
                    />
                  </td>

                  <td class="px-2 md:px-4 py-2 md:py-3">
                    <div class="flex items-center gap-2">
                      <div class="flex-1">
                        <InputText
                          type="text"
                          v-model="record.note"
                          placeholder="備考（欠勤・みなし出勤は理由入力）"
                          size="md"
                        />
                      </div>

                      <!-- // 変更がある行だけ削除アイコンを出す -->
                      <button
                        v-if="isChanged(record.date)"
                        class="transition-opacity hover:opacity-70"
                        :style="{ color: 'var(--danger-500)' }"
                        @click="handleDeleteChange(record.date)"
                        aria-label="変更を取り消す"
                      >
                        <Trash2 class="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Changes Preview -->
      <div>
        <h2 class="mb-3 flex items-center gap-2" :style="{ color: 'var(--text-primary)' }">
          変更内容
          <span class="text-sm" :style="{ color: 'var(--text-secondary)' }">({{ changes.length }}件)</span>
        </h2>

        <Alert v-if="!changes.length" tone="info" withIcon>
          変更はまだありません
        </Alert>

        <div v-else class="overflow-hidden" :style="tableStyle">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '20%' }">日付</th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '30%' }">勤怠区分</th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '35%' }">備考</th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '15%' }">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(c, idx) in changes" :key="c.date" :style="{ background: idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.01)' }">
                  <td class="px-2 md:px-4 py-2 md:py-3 font-medium text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)' }">{{ c.date }}</td>
                  <td class="px-2 md:px-4 py-2 md:py-3 text-[10px] md:text-sm" :style="{ color: 'var(--text-secondary)' }">
                    <div class="flex flex-col">
                      <span>旧: {{ c.oldType }}</span>
                      <span class="font-medium" :style="{ color: 'var(--primary-500)' }">新: {{ c.newType }}</span>
                    </div>
                  </td>
                  <td class="px-2 md:px-4 py-2 md:py-3 text-[10px] md:text-sm" :style="{ color: 'var(--text-secondary)' }">
                    <div class="flex flex-col">
                      <span>旧: {{ c.oldNote || '-' }}</span>
                      <span class="font-medium" :style="{ color: 'var(--primary-500)' }">新: {{ c.newNote || '-' }}</span>
                    </div>
                  </td>
                  <td class="px-2 md:px-4 py-2 md:py-3">
                    <Button type="secondary" size="sm" :icon="Trash2" iconPosition="only" @click="() => handleDeleteChange(c.date)" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex justify-end gap-3 pt-2">
        <Button type="secondary" size="lg" @click="resetAll" :disabled="!changes.length">
          元に戻す
        </Button>
        <Button type="primary" size="lg" :icon="Save" iconPosition="left" @click="handleSave" :disabled="!changes.length || isSaving">
          {{ isSaving ? '保存中...' : '保存する' }}
        </Button>
      </div>
    </div>
  </ContainerCard>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import ContainerCard from '../components/ds/ContainerCard.vue'
import Button from '../components/ds/Button.vue'
import Select from '../components/ds/Select.vue'
import InputText from '../components/ds/InputText.vue'
import Alert from '../components/ds/Alert.vue'
import {
  generateCalendar,
  attendanceTypeOptions,
  type AttendanceRecord,
  type AttendanceChange,
  type AttendanceType,
} from '../lib/attendanceData'
import { ChevronLeft, ChevronRight, Trash2, Save, AlertCircle } from 'lucide-vue-next'
import type { CSSProperties } from 'vue'

// // React版AttendanceView.tsxをVue化（モックの勤怠カレンダー）
const year = ref(2026)
const month = ref(2)
const calendar = ref<AttendanceRecord[]>([])
const originalCalendar = ref<AttendanceRecord[]>([])
const changes = ref<AttendanceChange[]>([])
let successMessage = ref<string[]>([])

// 締切日時（モック）
const deadline = '2026-02-28 23:59'

const isSaving = ref(false)

const tableStyle: CSSProperties = {
  background: 'var(--neu-base)',
  boxShadow: 'var(--neu-shadow-inset-sm)',
  borderRadius: 'var(--r-20)',
}

const loadCalendar = () => {
  const cal = generateCalendar(year.value, month.value)
  calendar.value = cal
  originalCalendar.value = JSON.parse(JSON.stringify(cal))
  changes.value = []
}

onMounted(loadCalendar)
// v-model で直接 record を更新するので、calendar を監視して差分を再計算
watch(calendar, (updated) => {
  detectChanges(updated)
}, { deep: true })


const handlePrevMonth = () => {
  if (month.value === 1) {
    year.value -= 1
    month.value = 12
  } else {
    month.value -= 1
  }
  loadCalendar()
}

const handleNextMonth = () => {
  if (month.value === 12) {
    year.value += 1
    month.value = 1
  } else {
    month.value += 1
  }
  loadCalendar()
}

const detectChanges = (updated: AttendanceRecord[]) => {
  const detected: AttendanceChange[] = []
  updated.forEach((record, index) => {
    const original = originalCalendar.value[index]
    if (record.type !== original.type || record.note !== original.note) {
      detected.push({
        date: record.date,
        oldType: original.type,
        newType: record.type,
        oldNote: original.note,
        newNote: record.note,
      })
    }
  })
  changes.value = detected
}

const handleTypeChange = (index: number, newType: AttendanceType) => {
  const updated = [...calendar.value]
  updated[index] = { ...updated[index], type: newType }
  calendar.value = updated
  detectChanges(updated)
}

const handleNoteChange = (index: number, newNote: string) => {
  const updated = [...calendar.value]
  updated[index] = { ...updated[index], note: newNote }
  calendar.value = updated
  detectChanges(updated)
}

const handleDeleteChange = (date: string) => {
  const idx = calendar.value.findIndex((r) => r.date === date)
  if (idx === -1) return
  const updated = [...calendar.value]
  updated[idx] = { ...originalCalendar.value[idx] }
  calendar.value = updated
  detectChanges(updated)
}

const resetAll = () => {
  calendar.value = JSON.parse(JSON.stringify(originalCalendar.value))
  changes.value = []
}

const handleSave = async () => {
  isSaving.value = true
  // モック保存処理
  await new Promise((resolve) => setTimeout(resolve, 500))

  successMessage.value = ['勤怠データを保存しました']
  setTimeout(() => (successMessage.value = []), 3000)

  originalCalendar.value = JSON.parse(JSON.stringify(calendar.value))
  changes.value = []
  isSaving.value = false
}

const isWeekend = (r: AttendanceRecord) => r.dayOfWeek === '土' || r.dayOfWeek === '日'
const isChanged = (date: string) => changes.value.some((c) => c.date === date)

const rowBgColor = (r: AttendanceRecord, index: number) => {
  const weekend = isWeekend(r)
  if (r.isHoliday) return 'rgba(255, 107, 107, 0.1)'
  if (weekend) return 'rgba(92, 124, 250, 0.05)'
  return index % 2 === 0 ? 'transparent' : 'rgba(0, 0, 0, 0.01)'
}
</script>
