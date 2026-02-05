<template>
  <div class="w-full" :class="className">
    <label
      v-if="label"
      class="block mb-2 text-[var(--type-label)] font-medium"
      :style="{ color: 'var(--text-primary)' }"
    >
      {{ label }}
    </label>

    <div class="relative">
      <div
        class="flex items-center gap-3 transition-all duration-200"
        :class="[sizeClass, paddingClass]"
        :style="containerStyle"
      >
        <!-- // 実体は select。表示はテキスト（デザイン維持のため） -->
        <select
          :value="value"
          @change="onChange(($event.target as HTMLSelectElement).value)"
          @focus="isFocused = true"
          @blur="isFocused = false"
          :disabled="disabled"
          class="flex-1 bg-transparent border-none outline-none appearance-none cursor-pointer w-full absolute inset-0 px-4 opacity-0"
          :style="{ color: 'var(--text-primary)' }"
        >
          <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
          <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
        </select>

        <span class="pointer-events-none whitespace-nowrap overflow-hidden text-ellipsis" :style="{ color: 'var(--text-primary)' }">
          {{ displayLabel }}
        </span>
      </div>

      <!-- Dropdown icon -->
      <div
        class="absolute top-1/2 -translate-y-1/2 pointer-events-none"
        :class="iconClass"
        :style="{ color: 'var(--text-tertiary)' }"
      >
        <ChevronDown class="w-5 h-5" />
      </div>
    </div>

    <p v-if="helperText" class="mt-1 text-xs" :style="{ color: error ? 'var(--danger-500)' : 'var(--text-tertiary)' }">
      {{ helperText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type CSSProperties } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

// // v-model対応版 Select

type SelectSize = 'md' | 'lg'

type SelectOption = {
  value: string
  label: string
}

const props = defineProps<{
  options: SelectOption[]
  modelValue: string
  placeholder?: string
  disabled?: boolean
  error?: boolean
  helperText?: string
  size?: SelectSize
  className?: string
  label?: string
}>()

const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const isFocused = ref(false)

const value = computed(() => props.modelValue)
const onChange = (v: string) => emit('update:modelValue', v)

const size = computed(() => props.size ?? 'md')
const className = computed(() => props.className ?? '')
const disabled = computed(() => props.disabled ?? false)
const error = computed(() => props.error ?? false)

const sizeClass = computed(() => (size.value === 'lg' ? 'h-12 text-base rounded-2xl' : 'h-10 text-[11px] md:text-base rounded-2xl'))
const paddingClass = computed(() => (size.value === 'lg' ? 'px-4 pr-10' : 'px-3 md:px-4 pr-8 md:pr-10'))
const iconClass = computed(() => (size.value === 'lg' ? 'right-4' : 'right-2 md:right-4'))

const containerStyle = computed<CSSProperties>(() => {
  return {
    background: 'var(--neu-base)',
    boxShadow: error.value
      ? 'inset 2px 2px 6px rgba(255, 107, 107, 0.3), inset -2px -2px 6px rgba(255, 255, 255, 0.5)'
      : isFocused.value
      ? 'inset 3px 3px 8px var(--shadow-dark), inset -3px -3px 8px var(--shadow-light)'
      : 'inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light)',
  }
})

const displayLabel = computed(() => {
  if (!props.modelValue) return props.placeholder ?? '選択してください'
  return props.options.find((o) => o.value === props.modelValue)?.label ?? props.modelValue
})
</script>
