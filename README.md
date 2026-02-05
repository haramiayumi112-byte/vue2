3画面の実装依頼用まとめ

この実装してほしいフォルダ

 src/views/UsersView.vue
   ユーザー管理（一覧）
   作成ボタン（/users/create）
   編集ボタン（/users/:userId/edit）
   削除ボタン（confirm→削除API→一覧更新）

 src/views/UserCreateView.vue
   ユーザー作成
   入力：ID / 名前 / 入社日 / PW / 管理者チェック
   仕様：IDは保存前に trim + toLowerCase（小文字化）

 src/views/UserEditView.vue
   ユーザー編集（PWのみ）
   userId/名前は表示のみ（編集不可）
   新PW + 確認PW のみ変更、簡易バリデあり

やってほしいこと（依頼内容）
1) ルーティングを追加
 /users                 -> UsersView
 /users/create          -> UserCreateView
 /users/:userId/edit    -> UserEditView

2) APIつなぎ込み（ここはプロジェクト実情に合わせて変更してOK）
 Users一覧：
  - GET /api/users -> User[]
 User作成：
  - POST /api/users
    body: { userId, userName, joinDate, password, isAdmin }
 User取得（表示用。Edit画面で userName を表示したい場合）：
  - GET /api/users/:userId -> { userId, userName, ... }
 PW更新（Edit画面）：
  - PATCH /api/users/:userId/password
    body: { password }
 User削除：
  - DELETE /api/users/:userId

※エンドポイント名やpayloadは仮。バックエンド側に合わせて統一してほしい。

画面ごとの要件チェックリスト

■ UsersView（一覧）
  画面表示時に users を取得してテーブルに表示
  エラー時は errorMessage を表示（赤文字）
  作成ボタンで /users/create に遷移
  編集ボタンで /users/:userId/edit に遷移
  削除ボタンは confirm を出す
  削除成功後は一覧を再取得（fetchUsers()）
  “自分自身を削除”など特別な文言が必要なら、仕様として追加

■ UserCreateView（作成）
 必須チェック（ID/名前/入社日/PW）
 IDは submit 時に `trim().toLowerCase()` してpayloadへ
 作成成功 → /users へ戻る
 失敗 → errorMessage 表示
 送信中は loading でボタンdisable（入れてほしい）

■ UserEditView（PWのみ）
 userId は route param から取得して表示
 userName は “表示だけ”したいなら GETで取得（不要なら '-' 表示でもOK）
 新PW + 確認PW：必須＆一致チェック
 更新成功 → /users へ戻る
 失敗 → errorMessage 表示
 送信中は loading でボタンdisable

命名・型（希望）
- userId: string
- userName: string
- joinDate: string（YYYY-MM-DD想定）
- isAdmin: boolean
- エラーメッセージは string（空文字なら非表示）

備考
 まずは “画面が動く” を優先してOK（見た目は後で揃える）
 APIの戻りが違うなら、型・表示項目は柔軟に変えていい
 追加の管理画面（ログ/有給管理など）も同じ方針で後で足す予定
