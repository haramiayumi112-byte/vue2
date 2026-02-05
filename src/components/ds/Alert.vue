<template>
  <!-- // success / error / info / warning を切り替えるアラート -->
  <div class="flex items-start gap-3 p-4 rounded-2xl" :class="className" :style="alertStyle" role="alert">
    <component
      v-if="withIcon"
      :is="iconComp"
      class="w-5 h-5 flex-shrink-0 mt-0.5"
      :style="{ color: iconColor }"
    />
    <div class="flex-1 text-sm font-medium">
      <slot />
    </div>
    <button v-if="closable" @click="emit('close')" class="flex-shrink-0 hover:opacity-70 transition-opacity" :style="{ color: iconColor }" aria-label="閉じる">
      <X class="w-4 h-4" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-vue-next'

// // React版Alert.tsxをVue化
type AlertTone = 'success' | 'error' | 'info' | 'warning'

const props = defineProps<{
  tone: AlertTone
  withIcon?: boolean
  closable?: boolean
  className?: string
}>()

const emit = defineEmits<{ (e: 'close'): void }>()

const withIcon = computed(() => props.withIcon ?? true)
const closable = computed(() => props.closable ?? false)
const className = computed(() => props.className ?? '')

const toneConfig = computed(() => {
  const map = {
    success: {
      bg: 'linear-gradient(135deg, #d3f9d8 0%, #b2f2bb 100%)',
      text: '#2b8a3e',
      icon: CheckCircle,
      iconColor: '#2f9e44',
    },
    error: {
      bg: 'linear-gradient(135deg, #ffe3e3 0%, #ffc9c9 100%)',
      text: '#c92a2a',
      icon: AlertCircle,
      iconColor: '#e03131',
    },
    info: {
      bg: 'linear-gradient(135deg, #d0ebff 0%, #a5d8ff 100%)',
      text: '#1864ab',
      icon: Info,
      iconColor: '#1971c2',
    },
    warning: {
      bg: 'linear-gradient(135deg, #fff3bf 0%, #ffec99 100%)',
      text: '#e67700',
      icon: AlertTriangle,
      iconColor: '#f08c00',
    },
  } as const
  return map[props.tone]
})

const iconComp = computed(() => toneConfig.value.icon)
const iconColor = computed(() => toneConfig.value.iconColor)

const alertStyle = computed<CSSProperties>(() => ({
  background: toneConfig.value.bg,
  boxShadow: 'var(--neu-shadow-sm)',
  color: toneConfig.value.text,
}))

</script>
