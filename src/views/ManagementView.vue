<template>
  <!-- TODO: 有給管理（管理者向け）画面 -->
  <section class="container">
    <h1>有給管理</h1>

    <!-- Section 1: 未消化一覧 -->
    <div class="section">
      <h2>有給未消化一覧</h2>
      <div class="table-wrap">
        <!--
          columns例:
          - ユーザー
          - 期限（締切）
          - 残日数
        -->
      </div>
    </div>

    <!-- Section 2: 未更新一覧 -->
    <div class="section">
      <h2>有給未更新一覧</h2>
      <div class="table-wrap">
        <!--
          columns例:
          - ユーザー
          - 最終更新日
          - メッセージ
        -->
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// TODO: API呼び出し（未消化/未更新の2種類を取得）
// 例）onMountedで2つ叩く or 1APIでまとめて取る
</script>

<style scoped>
.container { padding: 16px; }
.section { margin-top: 16px; }
.table-wrap { margin-top: 8px; }
</style>
