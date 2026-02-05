<template>
  <!--
    ✅ UserCreateView.vue（ユーザー作成）
    【この画面で作ってほしいもの（要件）】
    1) 入力フォーム
       userId（必須）※保存前に小文字化
       userName（必須）
       joinDate（必須）
       password（必須）
       isAdmin（チェック）
    2) バリデーション（最低限）
        必須チェック（空ならエラー）
        userId は trim + toLowerCase を submit 時に実行
    3) 作成APIを呼ぶ
        成功：/users に戻る
        失敗：画面にエラー表示
    4) UX（任意）
        送信中はボタンdisable
        password の表示切替（必要なら）

    【APIの想定（例）】
    POST /api/users
      body: { userId, userName, joinDate, password, isAdmin }
  -->

  <section class="container">
    <h1>ユーザー作成</h1>

    <form class="form" @submit.prevent="onSubmit">
      <div class="row">
        <label for="userId">ユーザーID</label>
        <input id="userId" v-model="form.userId" type="text" autocomplete="off" />
        <small class="hint">※作成時に小文字化します（例：ABC → abc）</small>
      </div>

      <div class="row">
        <label for="userName">ユーザー名</label>
        <input id="userName" v-model="form.userName" type="text" />
      </div>

      <div class="row">
        <label for="joinDate">入社日</label>
        <input id="joinDate" v-model="form.joinDate" type="date" />
      </div>

      <div class="row">
        <label for="password">パスワード</label>
        <input id="password" v-model="form.password" type="password" />
      </div>

      <div class="row checkbox-row">
        <label class="checkbox">
          <input v-model="form.isAdmin" type="checkbox" />
          管理者
        </label>
      </div>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

      <div class="actions">
        <button type="button" class="btn" @click="goBack" :disabled="loading">戻る</button>
        <button type="submit" class="btn primary" :disabled="loading">作成</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

type CreateUserForm = {
  userId: string;
  userName: string;
  joinDate: string; // YYYY-MM-DD
  password: string;
  isAdmin: boolean;
};

const router = useRouter();

const loading = ref(false);
const errorMessage = ref("");

const form = reactive<CreateUserForm>({
  userId: "",
  userName: "",
  joinDate: "",
  password: "",
  isAdmin: false,
});

/** ✅ 最低限のバリデーション */
function validate(): string {
  if (!form.userId.trim()) return "ユーザーIDは必須です";
  if (!form.userName.trim()) return "ユーザー名は必須です";
  if (!form.joinDate) return "入社日は必須です";
  if (!form.password) return "パスワードは必須です";
  return "";
}

async function onSubmit() {
  errorMessage.value = "";
  const msg = validate();
  if (msg) {
    errorMessage.value = msg;
    return;
  }

  // ✅ 仕様：ユーザーIDは小文字化して保存する
  const payload = {
    userId: form.userId.trim().toLowerCase(),
    userName: form.userName.trim(),
    joinDate: form.joinDate,
    password: form.password,
    isAdmin: form.isAdmin,
  };

  loading.value = true;
  try {
    // TODO: API実装（例）
    // const res = await fetch("/api/users", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });
    // if (!res.ok) throw new Error("作成に失敗しました");

    router.push("/users");
  } catch (e) {
    errorMessage.value = (e as Error).message ?? "作成に失敗しました";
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
.form { display: grid; gap: 12px; max-width: 560px; margin-top: 12px; }
.row { display: grid; gap: 6px; }
.hint { color: #666; }
.checkbox-row { margin-top: 4px; }
.actions { display:flex; justify-content:flex-end; gap: 8px; margin-top: 8px; }
.btn { padding: 8px 12px; border-radius: 10px; border: 1px solid #c9c9c9; background: #fff; cursor: pointer; }
.btn.primary { background: deepskyblue; border-color: deepskyblue; color: #fff; }
.error { color: #b00020; }
</style>
