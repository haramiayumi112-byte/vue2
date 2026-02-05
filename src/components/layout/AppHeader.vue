<template>
  <header :style="headerStyle">
    <div class="max-w-[1440px] mx-auto px-4 md:px-10">
      <!-- Top Row: Logo + User Status -->
      <div class="flex items-center justify-between py-3 md:py-4">
        <!-- Mobile: Hamburger + Logo -->
        <div class="flex items-center gap-3">
          <button
            @click="isMobileMenuOpen = true"
            class="md:hidden flex items-center justify-center w-10 h-10 rounded-2xl transition-all active:scale-95"
            :style="{ background: 'var(--neu-base)', boxShadow: 'var(--neu-shadow-sm)' }"
            aria-label="メニューを開く"
          >
            <Menu class="w-5 h-5" :style="{ color: 'var(--text-primary)' }" />
          </button>

          <!-- Logo Block -->
          <div class="flex items-center gap-2 md:gap-3">
            <div
              class="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center"
              :style="{ background: 'var(--neu-base)', boxShadow: 'var(--neu-shadow-sm)' }"
            >
              <Calendar class="w-4 h-4 md:w-5 md:h-5" :style="{ color: 'var(--primary-500)' }" />
            </div>
            <h1 class="text-base md:text-xl font-bold" :style="{ color: 'var(--text-primary)' }">
              <span class="hidden sm:inline">有給申請システム</span>
              <span class="sm:hidden">有給申請</span>
            </h1>
          </div>
        </div>

        <!-- User Status Block -->
        <div class="flex items-center gap-2 md:gap-6">
          <div class="flex flex-col items-end gap-0.5 md:gap-1">
            <div class="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm">
              <span class="font-mono font-medium" :style="{ color: 'var(--text-primary)' }">{{ user.userId }}</span>
              <span class="hidden md:inline" :style="{ color: 'var(--text-tertiary)' }">/</span>
              <span class="hidden md:inline font-medium" :style="{ color: 'var(--text-primary)' }">{{ user.name }}</span>
            </div>
            <p class="text-[10px] md:text-xs" :style="{ color: 'var(--text-secondary)' }">
              {{ user.name }}さんログイン中
            </p>
          </div>

          <!-- Rule Status -->
          <div
            v-if="paidLeaveInfo"
            class="px-2 md:px-3 lg:px-4 py-1 md:py-1.5 lg:py-2 rounded-xl md:rounded-2xl transition-all"
            :style="{
              background: isMandatoryAchieved
                ? 'linear-gradient(135deg, #d3f9d8 0%, #b2f2bb 100%)'
                : 'linear-gradient(135deg, #fff3bf 0%, #ffec99 100%)',
              boxShadow: 'var(--neu-shadow-sm)',
            }"
          >
            <p
              v-if="isMandatoryAchieved"
              class="text-[10px] md:text-xs lg:text-sm font-bold whitespace-nowrap"
              :style="{ color: '#2b8a3e' }"
            >
              ✓ 義務達成
            </p>
            <div v-else class="flex flex-col gap-0.5">
              <p class="text-[10px] md:text-xs lg:text-sm font-medium whitespace-nowrap" :style="{ color: '#e67700' }">
                あと
                <span class="text-sm md:text-base lg:text-lg font-bold">{{ paidLeaveInfo.mandatoryRemainingDays }}</span>日
              </p>
              <p class="text-[9px] md:text-xs hidden md:block" :style="{ color: '#f08c00' }">
                期限: {{ paidLeaveInfo.mandatoryDeadline }}
              </p>
            </div>
          </div>

          <!-- Logout Button (Desktop Only) -->
          <button
            class="hidden md:flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-2xl transition-all active:scale-95"
            :style="logoutButtonStyle"
            @click="emit('logout')"
            @mousedown="logoutPressed = true"
            @mouseup="logoutPressed = false"
            @mouseleave="logoutPressed = false"
          >
            <LogOut class="w-4 h-4" :style="{ color: 'var(--text-secondary)' }" />
            <span class="text-sm font-medium" :style="{ color: 'var(--text-primary)' }">ログアウト</span>
          </button>
        </div>
      </div>

      <!-- Tab Bar (Desktop Only) -->
      <nav class="hidden md:flex gap-2 pt-2 pb-4" role="navigation">
        <TabItem
          v-for="nav in visibleNavItems"
          :key="nav.path"
          :label="nav.label"
          :path="nav.path"
          :isActive="route.path === nav.path"
          :icon="nav.icon"
        />
      </nav>
    </div>
  </header>

  <!-- Mobile Menu Drawer -->
  <MobileMenu
    :isOpen="isMobileMenuOpen"
    :user="user"
    @close="isMobileMenuOpen = false"
    @logout="onMobileLogout"
  />
</template>

<script setup lang="ts">
import { computed, ref, type CSSProperties, type Component } from 'vue'
import { useRoute } from 'vue-router'
import { LogOut, Calendar, Menu, Home, FileText, Users, ClipboardCheck, History } from 'lucide-vue-next'
import type { User } from '../../lib/auth'
import type { UserPaidLeaveInfo } from '../../lib/paidLeaveInfo'
import TabItem from './TabItem.vue'
import MobileMenu from './MobileMenu.vue'

const props = defineProps<{
  user: User
  paidLeaveInfo: UserPaidLeaveInfo | null
}>()

// ✅ defineEmits は1回だけ
const emit = defineEmits<{ (e: 'logout'): void }>()

const route = useRoute()
const isMobileMenuOpen = ref(false)
const logoutPressed = ref(false)

// ナビ（PCタブ）
const navItems = computed(() => {
  const items: Array<{ path: string; label: string; icon: Component; visible: boolean }> = [
    { path: '/home', label: '有給残日数', icon: Home, visible: true },
    { path: '/paid-register', label: '有給登録', icon: FileText, visible: true },
    { path: '/attendance', label: '勤怠入力', icon: Calendar, visible: true },
    { path: '/users', label: 'ユーザー管理', icon: Users, visible: props.user.isAdmin },
    { path: '/holiday-management', label: '有給管理', icon: ClipboardCheck, visible: props.user.isAdmin },
    { path: '/logs', label: '操作ログ', icon: History, visible: props.user.isAdmin },
  ]
  return items
})

// ✅ v-if をテンプレから消す（TS推論が安定する）
const visibleNavItems = computed(() => navItems.value.filter((n) => n.visible))

const isMandatoryAchieved = computed(() => props.paidLeaveInfo?.mandatoryRemainingDays === 0)

const headerStyle: CSSProperties = {
  background: 'var(--neu-base)',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
}

const logoutButtonStyle = computed<CSSProperties>(() => ({
  background: 'var(--neu-base)',
  boxShadow: logoutPressed.value ? 'var(--neu-shadow-inset-sm)' : 'var(--neu-shadow-sm)',
}))

const onMobileLogout = () => {
  isMobileMenuOpen.value = false
  emit('logout')
}
</script>
