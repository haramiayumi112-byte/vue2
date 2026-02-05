<template>
  <div v-if="disabled" class="px-4 py-2 text-sm font-medium rounded-2xl flex items-center whitespace-nowrap" :style="tabStyle">
    <span v-if="icon" class="mr-2 inline-flex shrink-0">
      <component :is="icon" />
    </span>
    <span>{{ label }}</span>
  </div>

  <RouterLink
    v-else
    :to="path"
    class="px-4 py-2 text-sm font-medium rounded-2xl transition-all duration-200 flex items-center whitespace-nowrap"
    :style="tabStyle"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <span v-if="icon" class="mr-2 inline-flex shrink-0">
      <component :is="icon" />
    </span>
    <span>{{ label }}</span>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed, ref, type CSSProperties, type Component } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  label: string
  path: string
  isActive?: boolean
  disabled?: boolean
  icon?: Component
}>()

const isActive = computed(() => props.isActive ?? false)
const disabled = computed(() => props.disabled ?? false)

// // React版TabItem.tsxをVue化
const tabStyle = computed<CSSProperties>(() => {
  if (disabled.value) {
    return {
      color: 'var(--text-tertiary)',
      cursor: 'not-allowed',
      background: 'var(--neu-base)',
      boxShadow: 'var(--neu-shadow-inset-sm)',
    }
  }

  if (isActive.value) {
    return {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: 'inset 4px 4px 8px rgba(0, 0, 0, 0.2), inset -2px -2px 6px rgba(255, 255, 255, 0.1)',
      color: '#ffffff',
    }
  }

  return {
    background: 'var(--neu-base)',
    boxShadow: 'var(--neu-shadow-inset-sm)',
    color: 'var(--text-secondary)',
  }
})

// // hover時の影だけ少し変える（タッチは影響なし）
const el = ref<HTMLElement | null>(null)
const onEnter = (e: MouseEvent) => {
  if (!disabled.value && !isActive.value) {
    ;(e.currentTarget as HTMLElement).style.boxShadow =
      'inset 3px 3px 6px var(--shadow-dark), inset -2px -2px 5px var(--shadow-light)'
  }
}
const onLeave = (e: MouseEvent) => {
  if (!disabled.value && !isActive.value) {
    ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--neu-shadow-inset-sm)'
  }
}
</script>
