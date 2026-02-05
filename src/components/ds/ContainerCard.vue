<template>
  <!-- // 画面の白い（ニューモーフィズム）コンテナ -->
  <div
    class="rounded-[var(--r-32)] max-w-[1000px] min-w-[320px] min-h-[500px] mx-auto"
    :class="[densityClass, className]"
    :style="cardStyle"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'

type Density = 'default' | 'compact'
type Elevation = 'flat' | 'raised'

const props = defineProps<{
  density?: Density
  elevation?: Elevation
  className?: string
}>()

const densityClass = computed(() => (props.density ?? 'default') === 'compact' ? 'p-3 md:p-6' : 'p-4 md:p-8')
const className = computed(() => props.className ?? '')

const cardStyle = computed<CSSProperties>(() => ({
  background: 'var(--neu-base)',
  boxShadow: (props.elevation ?? 'raised') === 'flat' ? 'none' : 'var(--neu-shadow-lg)',
}))
</script>
