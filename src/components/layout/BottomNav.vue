<template>
  <!-- // スマホサイズ用：アイコンのみの固定ボトムナビ -->
  <nav class="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4">
    <div
      class="max-w-[1440px] mx-auto rounded-2xl px-3 py-2 flex items-center justify-between"
      :style="{
        background: 'var(--neu-base)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)'
      }"
    >
      <RouterLink
        v-for="item in items"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition-all"
        :style="linkStyle(item.path)"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="text-[10px] font-medium whitespace-nowrap">{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
  <!-- // ボトムナビで画面が隠れないように、各画面の最下部に余白を入れたい場合は
       // ContainerCard に pb を足す、または main に padding-bottom を足してください -->
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Home, FileText, Calendar } from 'lucide-vue-next'

const route = useRoute()

const items = computed(() => [
  { path: '/home', label: 'ホーム', icon: Home },
  { path: '/paid-register', label: '申請', icon: FileText },
  { path: '/attendance', label: '勤怠', icon: Calendar },
])

// // 選択中のハイライト（アイコンのみの想定なので軽め）
const linkStyle = (path: string) => {
  const active = route.path === path
  return {
    background: active ? 'rgba(102, 126, 234, 0.12)' : 'transparent',
    color: active ? 'var(--primary-500)' : 'var(--text-secondary)',
  } as const
}
</script>
