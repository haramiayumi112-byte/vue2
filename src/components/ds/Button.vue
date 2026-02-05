<template>
  <!-- // Neumorphismボタン（Paidsystem-designの見た目を踏襲） -->
  <button
    type="button"
    :class="combinedClasses"
    :style="currentStyle"
    :disabled="disabled"
    @click="handleClick"
    @mousedown="onMouseDown"
    @mouseup="onMouseUp"
    @mouseleave="onMouseLeave"
  >
    <!-- // アイコンだけ表示 -->
    <template v-if="iconPosition === 'only'">
      <component :is="icon" v-if="icon" />
    </template>

    <template v-else>
      <component :is="icon" v-if="icon && iconPosition === 'left'" />
      <slot />
      <component :is="icon" v-if="icon && iconPosition === 'right'" />
    </template>
  </button>
</template>

<script setup lang="ts">
import { computed, ref, watchEffect, type CSSProperties, type Component } from 'vue'

// // React版Button.tsxをVue化
type ButtonType = 'primary' | 'secondary' | 'danger' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'
type IconPosition = 'none' | 'left' | 'right' | 'only'

const props = defineProps<{
  type?: ButtonType
  size?: ButtonSize
  icon?: Component
  iconPosition?: IconPosition
  disabled?: boolean
  className?: string
  fullWidth?: boolean
}>()

const emit = defineEmits<{ (e: 'click', ev: MouseEvent): void }>()

function handleClick(ev: MouseEvent) {
  if (disabled.value) return
  emit('click', ev)
}

const type = computed(() => props.type ?? 'primary')
const size = computed(() => props.size ?? 'md')
const iconPosition = computed<IconPosition>(() => props.iconPosition ?? 'none')
const disabled = computed(() => props.disabled ?? false)
const icon = computed(() => props.icon)

const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 outline-none whitespace-nowrap'

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-4 text-sm rounded-xl',
  md: 'h-10 px-5 text-base rounded-2xl',
  lg: 'h-12 px-6 text-base rounded-2xl',
}

const baseNeu: CSSProperties = {
  background: 'var(--neu-base)',
  boxShadow: 'var(--neu-shadow-md)',
}

const getNeuStyle = (): CSSProperties => {
  if (disabled.value) {
    return { ...baseNeu, opacity: 0.5, cursor: 'not-allowed' }
  }

  switch (type.value) {
    case 'primary':
      return {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '4px 4px 12px rgba(102, 126, 234, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.8)',
        color: '#ffffff',
      }
    case 'danger':
      return {
        background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
        boxShadow: '4px 4px 12px rgba(255, 107, 107, 0.3), -4px -4px 12px rgba(255, 255, 255, 0.8)',
        color: '#ffffff',
      }
    case 'ghost':
      return { background: 'transparent', boxShadow: 'none', color: 'var(--text-primary)' }
    default:
      return baseNeu
  }
}

const currentStyle = ref<CSSProperties>(getNeuStyle())
watchEffect(() => {
  currentStyle.value = getNeuStyle()
})

const combinedClasses = computed(() => {
  return [
    baseStyles,
    sizeStyles[size.value],
    props.fullWidth ? 'w-full' : '',
    disabled.value ? '' : 'active:scale-95',
    props.className ?? '',
  ]
    .join(' ')
    .trim()
    .replace(/\s+/g, ' ')
})

// // secondary（=neu-base）だけ押し込み表現を入れる
const isInsetEligible = computed(() => !disabled.value && type.value === 'secondary')

function onMouseDown() {
  if (isInsetEligible.value) currentStyle.value = { ...getNeuStyle(), boxShadow: 'var(--neu-shadow-inset-sm)' }
}
function onMouseUp() {
  if (isInsetEligible.value) currentStyle.value = getNeuStyle()
}
function onMouseLeave() {
  if (isInsetEligible.value) currentStyle.value = getNeuStyle()
}
</script>
