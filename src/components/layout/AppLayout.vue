<template>
  <div class="min-h-screen bg-[var(--bg-page)]">
    <AppHeader :user="user" :paidLeaveInfo="paidLeaveInfo" @logout="$emit('logout')" />

    <main class="max-w-[1440px] mx-auto px-4 md:px-10 py-4 md:py-6 pb-24 md:pb-6">
      <!-- // 各画面内容 -->
      <slot />
    </main>

    <!-- // スマホだけ：アイコンのみのボトムナビ（主要3画面） -->
    <BottomNav class="md:hidden" />
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import BottomNav from './BottomNav.vue'
import type { User } from '../../lib/auth'
import type { UserPaidLeaveInfo } from '../../lib/paidLeaveInfo'

defineEmits<{ (e: 'logout'): void }>()

defineProps<{
  user: User
  paidLeaveInfo: UserPaidLeaveInfo | null
}>()
</script>
