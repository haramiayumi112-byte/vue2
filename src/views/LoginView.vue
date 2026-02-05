<template>
  <div
    class="min-h-screen flex items-center justify-center px-4"
    :style="{ background: 'linear-gradient(135deg, #e0e5ec 0%, #f5f7fa 100%)' }"
    @keypress.enter="handleLogin"
  >
    <!-- Neumorphic Card -->
    <div
      class="w-full max-w-[380px] p-10 rounded-[2rem]"
      :style="{ background: '#e9ecef', boxShadow: '12px 12px 24px #c7cad0, -12px -12px 24px #ffffff' }"
    >
      <!-- Logo Icon -->
      <div class="flex justify-center mb-8">
        <div
          class="w-24 h-24 rounded-full flex items-center justify-center"
          :style="{ background: '#e9ecef', boxShadow: 'inset 6px 6px 12px #c7cad0, inset -6px -6px 12px #ffffff' }"
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="20" fill="#6c757d" font-weight="500">
              有休
            </text>
          </svg>
        </div>
      </div>

      <!-- Title -->
      <h1 class="text-center mb-8 text-2xl font-bold" :style="{ color: '#495057' }">有給登録ログイン</h1>

      <!-- Error Alert -->
      <div v-if="errors.length > 0" class="mb-6">
        <Alert tone="error" :withIcon="true">
          <ul class="list-disc list-inside">
            <li v-for="(err, idx) in errors" :key="idx">{{ err }}</li>
          </ul>
        </Alert>
      </div>

      <!-- User ID Input -->
      <div class="mb-6">
        <div
          class="flex items-center gap-3 px-4 h-12 rounded-2xl"
          :style="{ background: '#e9ecef', boxShadow: 'inset 4px 4px 8px #c7cad0, inset -4px -4px 8px #ffffff' }"
        >
          <User class="w-5 h-5 text-gray-500 flex-shrink-0" />
          <input
            v-model="userId"
            type="text"
            placeholder="User ID"
            class="flex-1 bg-transparent border-none outline-none text-base"
            :style="{ color: '#495057' }"
          />
        </div>
      </div>

      <!-- Password Input -->
      <div class="mb-8">
        <div
          class="flex items-center gap-3 px-4 h-12 rounded-2xl"
          :style="{ background: '#e9ecef', boxShadow: 'inset 4px 4px 8px #c7cad0, inset -4px -4px 8px #ffffff' }"
        >
          <Lock class="w-5 h-5 text-gray-500 flex-shrink-0" />
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Password"
            class="flex-1 bg-transparent border-none outline-none text-base"
            :style="{ color: '#495057' }"
          />
          <button type="button" class="flex-shrink-0 text-gray-500 hover:text-gray-700" @click="showPassword = !showPassword">
            <EyeOff v-if="showPassword" class="w-5 h-5" />
            <Eye v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Login Button -->
      <button
        class="w-full h-12 rounded-2xl font-medium text-base transition-all duration-200 active:scale-95"
        :style="loginButtonStyle"
        @click="handleLogin"
        @mousedown="pressLoginBtn(true)"
        @mouseup="pressLoginBtn(false)"
        @mouseleave="pressLoginBtn(false)"
      >
        ログイン
      </button>

      <!-- Test Accounts -->
      <div class="mt-8 p-4 rounded-xl text-xs" :style="{ background: 'rgba(255, 255, 255, 0.3)' }">
        <p class="font-medium mb-2 text-gray-600">テストアカウント:</p>
        <div class="space-y-1 text-gray-600">
          <p>管理者: admin / admin</p>
          <p>一般: user1 / password</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { User, Lock, Eye, EyeOff } from 'lucide-vue-next'
import Alert from '../components/ds/Alert.vue'
import { authenticate, setCurrentUser } from '../lib/auth'

const router = useRouter()

// // 入力状態
const userId = ref('')
const password = ref('')
const showPassword = ref(false)
const errors = ref<string[]>([])

// // 押し込み表現（boxShadowを切り替え）
const pressed = ref(false)
const loginButtonStyle = computed(() => ({
  background: '#e9ecef',
  boxShadow: pressed.value
    ? 'inset 4px 4px 8px #c7cad0, inset -4px -4px 8px #ffffff'
    : '6px 6px 12px #c7cad0, -6px -6px 12px #ffffff',
  color: '#495057',
}))

function pressLoginBtn(isDown: boolean) {
  pressed.value = isDown
}

async function handleLogin() {
  errors.value = []

  // // 入力チェック
  const validation: string[] = []
  if (!userId.value) validation.push('ユーザーIDを入力してください')
  if (!password.value) validation.push('パスワードを入力してください')
  if (validation.length) {
    errors.value = validation
    return
  }

  // // 認証（モック）
  const user = authenticate(userId.value, password.value)
  if (!user) {
    errors.value = ['ユーザーIDまたはパスワードが正しくありません']
    return
  }

  setCurrentUser(user)
  router.push('/home')
}
</script>
