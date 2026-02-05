<template>
  <template v-if="isOpen">
    <!-- Backdrop -->
    <div
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
      @click="$emit('close')"
      :style="{ backdropFilter: 'blur(2px)' }"
    />

    <!-- Drawer Menu -->
    <div
      class="fixed top-0 left-0 h-full w-[280px] z-50 overflow-y-auto transition-transform duration-300"
      :style="{
        background: 'var(--neu-base)',
        boxShadow: '8px 0 24px rgba(0, 0, 0, 0.15)'
      }"
    >
      <!-- Header -->
      <div
        class="p-4 flex items-center justify-between"
        :style="{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)'
        }"
      >
        <div>
          <p class="text-white font-bold text-lg">{{ user.name }}</p>
          <p class="text-white text-xs opacity-90">@{{ user.userId }}</p>
        </div>
        <button
          class="text-white hover:opacity-80 transition-opacity"
          @click="$emit('close')"
          aria-label="メニューを閉じる"
        >
          <X class="w-6 h-6" />
        </button>
      </div>

      <!-- Menu Items -->
      <nav class="py-2">
        <RouterLink
          v-for="item in visibleItems"
          :key="item.path"
          :to="item.path"
          @click="$emit('close')"
          class="flex items-center gap-3 px-4 py-3 transition-all"
          :style="{
            background: isActive(item.path) ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
            borderLeft: isActive(item.path) ? '4px solid #667eea' : '4px solid transparent',
            color: isActive(item.path) ? 'var(--primary-500)' : 'var(--text-primary)'
          }"
        >
          <span :style="{ color: isActive(item.path) ? 'var(--primary-500)' : 'var(--text-secondary)' }">
            <component :is="item.icon" class="w-5 h-5" />
          </span>
          <span class="font-medium text-sm">{{ item.label }}</span>
        </RouterLink>

        <!-- Divider -->
        <div class="my-2 mx-4" :style="{ borderTop: '1px solid var(--border-1)' }" />

        <!-- Logout -->
        <button
          class="flex items-center gap-3 px-4 py-3 w-full text-left transition-all hover:bg-red-50"
          :style="{ color: 'var(--danger-500)' }"
          @click="handleLogout"
        >
          <LogOut class="w-5 h-5" />
          <span class="font-medium text-sm">ログアウト</span>
        </button>
      </nav>
    </div>
  </template>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { X, Home, FileText, Calendar, Users, ClipboardCheck, History, LogOut } from 'lucide-vue-next'
import type { User } from '../../lib/auth'

const props = defineProps<{ isOpen: boolean; user: User }>()

// Vueのscript setup内でemitを使うため
const emit = defineEmits<{ (e: 'close'): void; (e: 'logout'): void }>()

const route = useRoute()

const menuItems = computed(() => [
  { path: '/home', label: '有給残日数', icon: Home, visible: true },
  { path: '/paid-register', label: '有給登録', icon: FileText, visible: true },
  { path: '/attendance', label: '勤怠修正一括申請', icon: Calendar, visible: true },
  { path: '/users', label: 'ユーザー管理', icon: Users, visible: props.user.isAdmin },
  { path: '/holiday-management', label: '有給管理', icon: ClipboardCheck, visible: props.user.isAdmin },
  { path: '/logs', label: '操作ログ一覧', icon: History, visible: props.user.isAdmin },
])

const visibleItems = computed(() => menuItems.value.filter((i) => i.visible))
const isActive = (path: string) => route.path === path

const handleLogout = () => {
  // 先に閉じてからログアウト
  emit('close')
  emit('logout')
}
</script>
