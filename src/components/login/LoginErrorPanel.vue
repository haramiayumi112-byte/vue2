<template>
  <!-- TODO: LoginView.vue から呼び出す「ログインエラー表示」部品 -->
  <div v-if="message" class="login-error">
    <!-- 例：権限不足・認証失敗・セッション切れ等 -->
    <strong>ログインできませんでした</strong>
    <p>{{ message }}</p>
  </div>
</template>

<script setup lang="ts">
// TODO: 親（LoginView.vue）から message を受け取る
defineProps<{
  message: string;
}>();
</script>

<style scoped>
.login-error {
  margin: 12px 0;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #f3b8be;
  background: #ffe9eb;
  color: #7a0010;
}
.login-error p { margin: 6px 0 0; }
</style>
