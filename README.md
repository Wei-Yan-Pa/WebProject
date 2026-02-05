# Dooray じゃんけんBot 🎮

Dooray Messenger用のじゃんけんゲームBotです。

## 機能

- ✊✌️✋ じゃんけんゲーム
- 📊 個人成績記録（勝敗・引き分け・勝率）
- 🏆 ランキング機能
- 🌐 テスト用Webインターフェース

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. サーバー起動

```bash
npm start
```

サーバーは `http://localhost:3000` で起動します。

### 3. テスト

ブラウザで以下にアクセス:
```
http://localhost:3000/test
```

ボタンをクリックしてじゃんけんゲームをテストできます。

## Dooray Messenger との連携

### Outgoing Webhook の設定

1. Dooray Messenger 管理画面にアクセス
2. **設定 > サービス連携 > Outgoing Webhook** に移動
3. 新しい Webhook を作成:
   - **トリガーワード**: `!じゃんけん`
   - **URL**: `http://your-server.com/janken`
   - **メソッド**: POST

### ランキング表示用 Webhook（オプション）

- **トリガーワード**: `!ランキング`
- **URL**: `http://your-server.com/janken-ranking`
- **メソッド**: POST

## 使い方

Dooray Messenger で:

```
!じゃんけん グー
!じゃんけん チョキ
!じゃんけん パー
!ランキング
```

## API エンドポイント

### POST /janken
じゃんけんをプレイ

リクエスト:
```json
{
  "text": "グー",
  "userId": "user123",
  "userName": "山田太郎"
}
```

レスポンス:
```json
{
  "text": "じゃんけん結果\n\nあなた: ✊ グー\nBot: ✌️ チョキ\n\n結果: あなたの勝ち！🎉\n\n..."
}
```

### POST /janken-ranking
ランキング表示

## デプロイ

### Heroku へのデプロイ

```bash
heroku create dooray-janken-bot
git push heroku main
```

### Railway へのデプロイ

1. Railway にログイン
2. 「New Project」→「Deploy from GitHub repo」
3. このリポジトリを選択

### Render へのデプロイ

1. Render にログイン
2. 「New Web Service」
3. このリポジトリを接続
4. Build Command: `npm install`
5. Start Command: `npm start`

## ライセンス

MIT
