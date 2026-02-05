<template>
  <!-- // 汎用テーブル（rowはスロットで描画） -->
  <div class="w-full overflow-hidden" :class="className" :style="tableStyle">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr :style="{ background: 'rgba(0, 0, 0, 0.02)' }">
            <th
              v-for="col in columns"
              :key="col.key"
              class="px-2 md:px-4 py-2 md:py-3 font-bold text-[10px] md:text-sm"
              :class="col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'"
              :style="{ width: col.width, color: 'var(--text-primary)' }"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody :class="density === 'compact' ? 'text-sm' : ''">
          <tr v-if="data.length === 0">
            <td :colspan="columns.length" class="px-4 py-12 text-center" :style="{ color: 'var(--text-tertiary)' }">
              {{ emptyMessage }}
            </td>
          </tr>
          <template v-else>
            <template v-for="(item, index) in data" :key="rowKey ? rowKey(item, index) : index">
              <!-- // rowの中身は親が自由に描く -->
              <slot name="row" :item="item" :index="index" />
            </template>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'

export type CellAlign = 'left' | 'center' | 'right'
export interface TableColumn {
  key: string
  label: string
  width?: string
  align?: CellAlign
}

type RowDensity = 'default' | 'compact'

const props = defineProps<{
  columns: TableColumn[]
  data: any[]
  density?: RowDensity
  emptyMessage?: string
  className?: string
  // // keyが欲しいとき用（なければindex）
  rowKey?: (item: any, index: number) => string | number
}>()

const density = computed(() => props.density ?? 'default')
const emptyMessage = computed(() => props.emptyMessage ?? 'データがありません')
const className = computed(() => props.className ?? '')

const tableStyle = computed<CSSProperties>(() => ({
  background: 'var(--neu-base)',
  boxShadow: 'var(--neu-shadow-inset-sm)',
  borderRadius: 'var(--r-20)',
}))
</script>
