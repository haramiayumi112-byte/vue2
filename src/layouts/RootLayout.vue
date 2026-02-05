<template>
  <!-- // ログイン後の全ページ共通レイアウト -->
  <AppLayout v-if="user" :user="user" :paidLeaveInfo="paidLeaveInfo" @logout="handleLogout">
    <RouterView />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, RouterView } from 'vue-router'
import AppLayout from '../components/layout/AppLayout.vue'
import { getCurrentUser, clearCurrentUser, type User } from '../lib/auth'
import { getPaidLeaveInfo, type UserPaidLeaveInfo } from '../lib/paidLeaveInfo'

const router = useRouter()

// // RootLayoutは「ログイン済みかどうか」を判定して、未ログインなら /login に戻す
const user = ref<User | null>(null)
const paidLeaveInfo = ref<UserPaidLeaveInfo | null>(null)

onMounted(() => {
  const current = getCurrentUser()
  if (!current) {
    router.replace('/login')
    return
  }
  user.value = current
  paidLeaveInfo.value = getPaidLeaveInfo(current.userId)
})

const handleLogout = () => {
  clearCurrentUser()
  user.value = null
  router.replace('/login')
}
</script>
