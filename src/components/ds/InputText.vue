<template>
  <div class="w-full" :class="className">
    <label
      v-if="label"
      class="block mb-2 text-[var(--type-label)] font-medium"
      :style="{ color: 'var(--text-primary)' }"
    >
      {{ label }}
    </label>

    <div class="flex items-center gap-3 px-4 transition-all duration-200" :class="sizeClass" :style="containerStyle">
      <!-- // 左アイコン -->
      <div v-if="icon" class="flex-shrink-0" :style="{ color: 'var(--text-tertiary)' }">
        <component :is="icon" class="w-5 h-5" />
      </div>

      <!-- // 入力欄 -->
      <input
        :type="inputType"
        :value="model"
        @input="(e) => (model = (e.target as HTMLInputElement).value)"
        @focus="isFocused = true"
        @blur="isFocused = false"
        :placeholder="placeholder"
        :disabled="disabled"
        class="flex-1 bg-transparent border-none outline-none"
        :style="{ color: 'var(--text-primary)' }"
      />

      <!-- // パスワード表示切替 -->
      <button
        v-if="showPasswordToggle && type === 'password'"
        type="button"
        class="flex-shrink-0 transition-colors"
        :style="{ color: 'var(--text-tertiary)' }"
        tabindex="-1"
        @click="showPassword = !showPassword"
      >
        <EyeOff v-if="showPassword" class="w-5 h-5" />
        <Eye v-else class="w-5 h-5" />
      </button>
    </div>

    <p v-if="helperText" class="mt-1 text-xs" :style="{ color: error ? 'var(--danger-500)' : 'var(--text-tertiary)' }">
      {{ helperText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type CSSProperties, type Component } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'

// // v-model対応のInputText（React版InputText.tsxをVue化）

type InputSize = 'md' | 'lg'

type InputType = 'text' | 'password' | 'email' | 'number' | 'date'

const props = defineProps<{
  modelValue: string
  type?: InputType
  size?: InputSize
  placeholder?: string
  disabled?: boolean
  error?: boolean
  helperText?: string
  showPasswordToggle?: boolean
  icon?: Component
  className?: string
  label?: string
}>()

const emit = defineEmits<{ (e: 'update:modelValue', v: string): void }>()

const model = computed({
  get: () => props.modelValue,
  set: (v: string) => emit('update:modelValue', v),
})

const type = computed(() => props.type ?? 'text')
const size = computed(() => props.size ?? 'md')
const placeholder = computed(() => props.placeholder ?? '')
const disabled = computed(() => props.disabled ?? false)
const error = computed(() => props.error ?? false)
const helperText = computed(() => props.helperText)
const showPasswordToggle = computed(() => props.showPasswordToggle ?? false)
const icon = computed(() => props.icon)
const className = computed(() => props.className ?? '')
const label = computed(() => props.label)

const showPassword = ref(false)
const isFocused = ref(false)

const sizeClass = computed(() => (size.value === 'lg' ? 'h-12 text-base rounded-2xl' : 'h-10 text-base rounded-2xl'))

const inputType = computed(() => (type.value === 'password' && showPassword.value ? 'text' : type.value))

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
</script>
