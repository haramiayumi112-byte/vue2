<template>
  <!-- TODO: 操作ログ画面 -->
  <section class="container">
    <h1>操作ログ</h1>

    <div class="filters">
      <!-- TODO: Actionフィルタ -->
      <label>
        Action
        <select v-model="filters.action">
          <option value="">すべて</option>
          <!-- TODO: action一覧を追加 -->
        </select>
      </label>

      <button type="button" @click="applyFilter">Filter</button>
    </div>

    <!-- TODO: ログ一覧テーブル -->
    <div class="table-wrap">
      <!--
        columns例:
        - 日時
        - ユーザー
        - Action
        - 成否（成功/失敗）
        - 詳細
      -->
    </div>

    <!-- TODO: ページネーション -->
    <div class="pager">
      <!-- Prev / Next -->
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from "vue";

// TODO: API接続前の仮の状態
const filters = reactive({
  action: "",
});

function applyFilter() {
  // TODO: フィルタ条件で再取得
}
</script>

<style scoped>
.container { padding: 16px; }
.filters { display: flex; gap: 12px; align-items: end; flex-wrap: wrap; margin: 12px 0; }
.table-wrap { margin-top: 8px; }
.pager { display: flex; justify-content: center; margin-top: 16px; }
</style>
