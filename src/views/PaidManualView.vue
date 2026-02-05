<template>
  <ContainerCard>
    <div v-if="!currentUser"></div>

    <div v-else class="flex flex-col gap-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 :style="{ color: 'var(--text-primary)' }">有給手動登録</h1>
          <p class="text-sm mt-1" :style="{ color: 'var(--text-secondary)' }">日付を指定して有給を登録</p>
        </div>
        <Button type="secondary" size="md" :icon="ArrowLeft" iconPosition="left" @click="() => navigate('/paid-register')">
          戻る
        </Button>
      </div>

      <!-- Errors -->
      <Alert v-if="errors.length" tone="error" withIcon>
        <ul class="list-disc list-inside">
          <li v-for="(e, idx) in errors" :key="idx">{{ e }}</li>
        </ul>
      </Alert>

      <!-- Date Input Section -->
      <div class="p-6 rounded-2xl" :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
        <h3 class="mb-4" :style="{ color: 'var(--text-primary)' }">日付を追加</h3>
        <div class="flex flex-wrap gap-3 items-end">
          <div class="flex-1 min-w-[200px]">
            <InputText
              type="date"
              v-model="currentDate"
              label="日付"
              size="md"
              :icon="Calendar"
            />
          </div>
          <div class="flex-1 min-w-[200px]">
            <Select
              :options="slotOptions"
              v-model="currentSlot"
              label="区分"
              size="md"
            />
          </div>
          <Button type="primary" size="md" :icon="Plus" iconPosition="left" @click="handleAddDate">
            追加
          </Button>
        </div>
      </div>

      <!-- Selected Dates List -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h3 :style="{ color: 'var(--text-primary)' }">選択した日付</h3>
          <p class="text-sm" :style="{ color: 'var(--text-secondary)' }">
            合計:
            <span class="font-bold text-lg" :style="{ color: 'var(--primary-500)' }">{{ totalDays }}</span>日
          </p>
        </div>

        <div v-if="selectedDates.length === 0" class="p-12 text-center rounded-2xl" :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
          <Calendar class="w-12 h-12 mx-auto mb-4" :style="{ color: 'var(--text-tertiary)' }" />
          <p :style="{ color: 'var(--text-tertiary)' }">日付が追加されていません</p>
        </div>

        <div v-else class="overflow-hidden" :style="tableStyle">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '40%' }">日付</th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '40%' }">区分</th>
                  <th class="px-2 md:px-4 py-2 md:py-3 text-left font-bold text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)', width: '20%' }">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in selectedDates"
                  :key="index"
                  :style="{ background: index % 2 === 0 ? 'transparent' : 'rgba(0, 0, 0, 0.01)' }"
                >
                  <td class="px-2 md:px-4 py-2 md:py-3 font-medium text-[10px] md:text-sm whitespace-nowrap" :style="{ color: 'var(--text-primary)' }">{{ item.date }}</td>
                  <td class="px-2 md:px-4 py-2 md:py-3 whitespace-nowrap">
                    <span
                      class="px-2 md:px-3 py-1 rounded-full text-[10px] md:text-sm font-medium whitespace-nowrap inline-block"
                      :style="{
                        background: 'var(--neu-base)',
                        boxShadow: 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)',
                        color: 'var(--primary-500)'
                      }"
                    >
                      {{ slotOptions.find((opt) => opt.value === item.slot)?.label }}
                    </span>
                  </td>
                  <td class="px-2 md:px-4 py-2 md:py-3">
                    <button @click="removeDate(index)" class="transition-opacity hover:opacity-70" :style="{ color: 'var(--danger-500)' }">
                      <X class="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end gap-3 pt-2">
        <Button type="secondary" size="lg" @click="() => navigate('/paid-register')">キャンセル</Button>
        <Button type="primary" size="lg" @click="handleSubmit" :disabled="selectedDates.length === 0">
          登録する（{{ totalDays }}日分）
        </Button>
      </div>
    </div>

    <!-- Confirmation Dialog -->
    <div v-if="showConfirmDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="max-w-md w-full mx-4 p-6 rounded-[var(--r-32)]" :style="{ background: 'var(--neu-base)', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)' }">
        <h3 class="mb-4" :style="{ color: 'var(--text-primary)' }">登録確認</h3>
        <p class="mb-4" :style="{ color: 'var(--text-primary)' }">以下の内容で有給を登録しますか？</p>
        <div class="p-4 rounded-2xl mb-6" :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
          <p class="mb-2" :style="{ color: 'var(--text-primary)' }">
            <span class="font-medium">登録日数:</span> {{ selectedDates.length }}件（合計{{ totalDays }}日）
          </p>
          <div class="mt-3 max-h-40 overflow-y-auto">
            <p v-for="(item, idx) in selectedDates" :key="idx" class="text-sm" :style="{ color: 'var(--text-secondary)' }">
              • {{ item.date }} - {{ slotOptions.find((opt) => opt.value === item.slot)?.label }}
            </p>
          </div>
        </div>
        <div class="flex justify-end gap-3">
          <Button type="secondary" size="md" @click="() => (showConfirmDialog = false)" :disabled="isSubmitting">キャンセル</Button>
          <Button type="primary" size="md" @click="confirmSubmit" :disabled="isSubmitting">
            {{ isSubmitting ? '登録中...' : '登録する' }}
          </Button>
        </div>
      </div>
    </div>
  </ContainerCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import ContainerCard from '../components/ds/ContainerCard.vue'
import Button from '../components/ds/Button.vue'
import InputText from '../components/ds/InputText.vue'
import Select from '../components/ds/Select.vue'
import Alert from '../components/ds/Alert.vue'
import { getCurrentUser } from '../lib/auth'
import { X, Calendar, Plus, ArrowLeft } from 'lucide-vue-next'

// // 画面状態
const router = useRouter()
const currentUser = getCurrentUser()

type Slot = 'FULL' | 'AM' | 'PM'
interface SelectedDate { date: string; slot: Slot }

const selectedDates = ref<SelectedDate[]>([])
const currentDate = ref('')
const currentSlot = ref<Slot>('FULL')
const errors = ref<string[]>([])
const showConfirmDialog = ref(false)
const isSubmitting = ref(false)

const slotOptions = [
  { value: 'FULL', label: '終日（1日）' },
  { value: 'AM', label: '午前（0.5日）' },
  { value: 'PM', label: '午後（0.5日）' },
]

const tableStyle = {
  background: 'var(--neu-base)',
  boxShadow: 'var(--neu-shadow-inset-sm)',
  borderRadius: 'var(--r-20)',
}

const totalDays = computed(() =>
  selectedDates.value.reduce((t, it) => t + (it.slot === 'FULL' ? 1 : 0.5), 0)
)

const navigate = (path: string) => router.push(path)

const handleAddDate = () => {
  errors.value = []

  if (!currentDate.value) {
    errors.value = ['日付を選択してください']
    return
  }

  // // 過去日付チェック
  const selected = new Date(currentDate.value)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (selected < today) {
    errors.value = ['過去の日付は選択できません']
    return
  }

  // // 重複チェック
  const duplicate = selectedDates.value.some((it) => it.date === currentDate.value && it.slot === currentSlot.value)
  if (duplicate) {
    errors.value = ['同じ日付と区分はすでに追加されています']
    return
  }

  // // 同日で終日と午前/午後は混在できない
  const sameDate = selectedDates.value.filter((it) => it.date === currentDate.value)
  if (sameDate.length) {
    const hasFull = sameDate.some((it) => it.slot === 'FULL')
    if (hasFull || currentSlot.value === 'FULL') {
      errors.value = ['終日を選択している日付に午前/午後は追加できません']
      return
    }
  }

  selectedDates.value = [...selectedDates.value, { date: currentDate.value, slot: currentSlot.value }]
  currentDate.value = ''
  currentSlot.value = 'FULL'
}

const removeDate = (index: number) => {
  selectedDates.value = selectedDates.value.filter((_, i) => i !== index)
}

const handleSubmit = () => {
  errors.value = []
  if (selectedDates.value.length === 0) {
    errors.value = ['日付を1つ以上追加してください']
    return
  }
  showConfirmDialog.value = true
}

const confirmSubmit = async () => {
  isSubmitting.value = true
  // // 本来はAPIにPOSTする
  await new Promise((r) => setTimeout(r, 1000))
  isSubmitting.value = false
  showConfirmDialog.value = false
  router.push('/paid-register')
}
</script>
