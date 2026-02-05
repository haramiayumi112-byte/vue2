<template>
  <!--
    ✅ UserEditView.vue（ユーザー編集：PWのみ）
    【この画面で作ってほしいもの（要件）】
    1) userId / userName は “表示のみ”
        userId は URLパラメータ（/users/:userId/edit）から取得
        userName は APIで取得して表示（任意：表示しない運用でもOK）
    2) 変更できるのは「新PW」「確認PW」だけ
    3) バリデーション（最低限）
        newPassword 必須
        confirmPassword 必須
        一致チェック
        （任意）長さチェック
    4) 更新APIを呼ぶ（PW更新）
        成功：/users に戻る
        失敗：画面にエラー表示

    【APIの想定（例）】
     GET  /api/users/:userId           -> { userId, userName, ... }（表示用）
     PATCH /api/users/:userId/password -> { password }
  -->

  <section class="container">
    <h1>ユーザー編集</h1>

    <!-- 表示のみ（編集しない） -->
    <div class="summary">
      <p><strong>ユーザーID:</strong> {{ userId }}</p>
      <p><strong>ユーザー名:</strong> {{ displayUserName || "-" }}</p>
    </div>

    <form class="form" @submit.prevent="onSubmit">
      <div class="row">
        <label for="newPassword">新しいパスワード</label>
        <input id="newPassword" v-model="form.newPassword" type="password" />
      </div>

      <div class="row">
        <label for="confirmPassword">確認パスワード</label>
        <input id="confirmPassword" v-model="form.confirmPassword" type="password" />
      </div>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div class="actions">
        <button type="button" class="btn" @click="goBack" :disabled="loading">戻る</button>
        <button type="submit" class="btn primary" :disabled="loading">保存</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

// ルート：/users/:userId/edit を想定
const userId = String(route.params.userId ?? "");

// 表示用（編集しない）
const displayUserName = ref<string>("");

const loading = ref(false);
const errorMessage = ref("");

const form = reactive({
  newPassword: "",
  confirmPassword: "",
});

/** 表示用データ取得（任意） */
onMounted(() => {
  fetchDisplayUser();
});

async function fetchDisplayUser() {
  // userIdが空の場合はここで弾くのもあり
  if (!userId) return;

  try {
    // TODO: API実装（例）
    // const res = await fetch(`/api/users/${encodeURIComponent(userId)}`);
    // if (!res.ok) throw new Error("ユーザー取得に失敗しました");
    // const data = await res.json();
    // displayUserName.value = data.userName ?? "";

    displayUserName.value = "";
  } catch (e) {
    // 表示だけなので、ここで失敗しても画面は続行してOK（方針次第）
    displayUserName.value = "";
  }
}

/** ✅ 最低限のバリデーション */
function validate(): string {
  if (!form.newPassword) return "新しいパスワードは必須です";
  if (!form.confirmPassword) return "確認パスワードは必須です";
  if (form.newPassword !== form.confirmPassword) return "パスワードが一致しません";
  // 任意：長さ
  // if (form.newPassword.length < 6) return "パスワードは6文字以上にしてください";
  return "";
}

async function onSubmit() {
  errorMessage.value = "";
  const msg = validate();
  if (msg) {
    errorMessage.value = msg;
    return;
  }

  loading.value = true;
  try {
    // TODO: API実装（例）
    // const res = await fetch(`/api/users/${encodeURIComponent(userId)}/password`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ password: form.newPassword }),
    // });
    // if (!res.ok) throw new Error("更新に失敗しました");

    router.push("/users");
  } catch (e) {
    errorMessage.value = (e as Error).message ?? "更新に失敗しました";
  } finally {
    loading.value = false;
  }
}

function goBack() {
  router.push("/users");
}
</script>

<style scoped>
.container { padding: 16px; }
.summary { margin: 10px 0 16px; color: #333; }
.form { display: grid; gap: 12px; max-width: 560px; }
.row { display: grid; gap: 6px; }
.actions { display:flex; justify-content:flex-end; gap: 8px; margin-top: 8px; }
.btn { padding: 8px 12px; border-radius: 10px; border: 1px solid #c9c9c9; background: #fff; cursor: pointer; }
.btn.primary { background: deepskyblue; border-color: deepskyblue; color: #fff; }
.error { color: #b00020; }
</style>
