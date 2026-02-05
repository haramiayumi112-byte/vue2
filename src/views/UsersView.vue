<template>
  <!--
    ✅ UsersView.vue（ユーザー管理：一覧）
    このファイルは「動く最小の骨組み」だけ入れてあります。
    実装要件/仕様メモ。

    【この画面で作ってほしいもの（要件）】
    1) ユーザー一覧を取得してテーブル表示
       - 表示項目例：userId / userName / joinDate / isAdmin
    2) 「作成」ボタン → /users/create へ遷移
    3) 「編集」ボタン → /users/:userId/edit へ遷移
       - 編集画面は「PWのみ」変更（userId/名前は表示のみ）
    4) 「削除」ボタン → confirmしてから削除
       - confirm文言例：「本当に削除しますか？」
       - 可能なら“自分自身を削除する場合”は警告文を強める（仕様があるなら）
    5) エラー表示
       - API失敗時は赤いメッセージを出す
    6) ローディング表示（任意）
       - 取得中にボタンdisableなど

    【APIの想定（例）】
    - GET    /api/users            -> User[]
    - DELETE /api/users/:userId    -> 204
    ※実際のエンドポイントはプロジェクトに合わせて変更してください

    【状態の持ち方（例）】
    - users: User[]
    - loading: boolean
    - errorMessage: string
  -->

  <section class="container">
    <header class="header">
      <h1>ユーザー管理</h1>

      <!-- 作成ボタン -->
      <button type="button" class="btn" @click="goCreate">
        作成
      </button>
    </header>

    <!-- エラー表示 -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- ローディング表示（任意） -->
    <p v-if="loading" class="muted">読み込み中...</p>

    <!-- 一覧テーブル -->
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>ユーザーID</th>
            <th>ユーザー名</th>
            <th>入社日</th>
            <th>管理者</th>
            <th>操作</th>
          </tr>
        </thead>

        <tbody>
          <!--
            ✅ ここは v-for で users を表示するだけ（最低限）
            - 空なら「データなし」行を出す
          -->
          <tr v-for="u in users" :key="u.userId">
            <td>{{ u.userId }}</td>
            <td>{{ u.userName }}</td>
            <td>{{ u.joinDate }}</td>
            <td>{{ u.isAdmin ? '○' : '-' }}</td>
            <td class="actions">
              <button type="button" class="btn" @click="goEdit(u.userId)">編集</button>
              <button type="button" class="btn danger" @click="onDelete(u.userId)">削除</button>
            </td>
          </tr>

          <tr v-if="!loading && users.length === 0">
            <td colspan="5" class="muted">ユーザーがありません</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

/**
 * ✅ 画面で使う最小の型（必要なら src/types に移動）
 * joinDate は表示の都合で string にしています（YYYY-MM-DD 等）
 */
type User = {
  userId: string;
  userName: string;
  joinDate: string;
  isAdmin: boolean;
};

const router = useRouter();

// 状態（最小）
const users = ref<User[]>([]);
const loading = ref(false);
const errorMessage = ref("");

// 画面表示時に一覧取得（最小）
onMounted(() => {
  fetchUsers();
});

/**
 * ✅ 一覧取得
 *  ここで API を叩く
 *  失敗したら errorMessage に入れる
 */
async function fetchUsers() {
  loading.value = true;
  errorMessage.value = "";

  try {
    // TODO: API実装（例）
    // const res = await fetch("/api/users");
    // if (!res.ok) throw new Error("一覧取得に失敗しました");
    // users.value = await res.json();

    // 仮データ（消してOK）
    users.value = [];
  } catch (e) {
    errorMessage.value = (e as Error).message ?? "一覧取得に失敗しました";
  } finally {
    loading.value = false;
  }
}

/** 作成画面へ */
function goCreate() {
  router.push("/users/create");
}

/** 編集画面へ */
function goEdit(userId: string) {
  router.push(`/users/${encodeURIComponent(userId)}/edit`);
}

/**
 * ✅ 削除（confirm付き）
 * - confirm OKなら削除APIを呼ぶ
 * - 削除後は一覧を更新（fetchUsers）か、usersから除外
 */
async function onDelete(userId: string) {
  const ok = confirm("本当に削除しますか？");
  if (!ok) return;

  loading.value = true;
  errorMessage.value = "";

  try {
    // TODO: API実装（例）
    // const res = await fetch(`/api/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
    // if (!res.ok) throw new Error("削除に失敗しました");

    // TODO: 成功後：一覧更新
    await fetchUsers();
  } catch (e) {
    errorMessage.value = (e as Error).message ?? "削除に失敗しました";
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
/* 見た目は全体CSSに寄せる。ここは最低限だけ。 */
.container { padding: 16px; }
.header { display:flex; align-items:center; justify-content:space-between; gap: 12px; }
.table-wrap { margin-top: 12px; overflow-x:auto; }
.table { width: 100%; border-collapse: collapse; }
.table th, .table td { border-bottom: 1px solid #ddd; padding: 10px; text-align: left; white-space: nowrap; }
.actions { display:flex; gap: 8px; }
.btn { padding: 8px 12px; border-radius: 10px; border: 1px solid #c9c9c9; background: #fff; cursor: pointer; }
.btn.danger { border-color: #f3b8be; }
.error { color: #b00020; margin-top: 8px; }
.muted { color: #666; }
</style>
