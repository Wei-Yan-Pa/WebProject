# Dooray じゃんけんBot - デプロイガイド 🚀

## 🎯 最も簡単なデプロイ方法

### 方法1: Render（推奨）- 完全無料

**手順：**

1. **Renderアカウントを作成**
   - https://render.com にアクセス
   - GitHubアカウントでサインアップ（または新規作成）

2. **新しいWebサービスを作成**
   - Dashboard → "New +" → "Web Service"
   - "Build and deploy from a Git repository" を選択

3. **GitHubリポジトリを接続**
   - プロジェクトファイルをGitHubにアップロード
   - またはRenderの "Deploy from Git" でリポジトリを接続

4. **設定を入力**
   - **Name**: `dooray-janken-bot`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

5. **デプロイ**
   - "Create Web Service" をクリック
   - 数分後にデプロイ完了！

6. **URLを取得**
   - デプロイ後、`https://dooray-janken-bot.onrender.com` のようなURLが発行されます

---

### 方法2: Railway（クレジットカード不要）

**手順：**

1. **Railwayアカウントを作成**
   - https://railway.app にアクセス
   - GitHubアカウントでサインアップ

2. **新しいプロジェクトを作成**
   - "New Project" → "Deploy from GitHub repo"
   - リポジトリを選択

3. **自動デプロイ**
   - Railwayが自動的に設定を検出してデプロイ

4. **URLを生成**
   - Settings → "Generate Domain"
   - `https://your-app.up.railway.app` のようなURLが発行されます

---

### 方法3: Glitch（最も簡単）

**手順：**

1. **Glitchにアクセス**
   - https://glitch.com にアクセス

2. **新しいプロジェクトを作成**
   - "New Project" → "Import from GitHub"
   - またはファイルをアップロード

3. **自動デプロイ**
   - Glitchが自動的にアプリを起動

4. **URLを取得**
   - `https://your-project.glitch.me`

---

### 方法4: Replit（ブラウザのみで完結）

**手順：**

1. **Replitにアクセス**
   - https://replit.com にアクセス

2. **新しいReplを作成**
   - "Create Repl" → "Import from GitHub"
   - またはファイルをアップロード

3. **Runボタンをクリック**
   - 自動的にデプロイされます

4. **URLを取得**
   - `https://your-repl.replit.app`

---

## 📋 GitHubなしでデプロイする方法

GitHubアカウントがない場合、以下の方法でデプロイできます：

### Render - ダイレクトアップロード

1. ダウンロードしたファイルを解凍
2. Render Dashboard → "New +" → "Web Service"
3. "Public Git repository" に以下を入力:
   ```
   https://github.com/your-github-username/dooray-janken-bot
   ```
4. または、Renderの "Static Sites" を使ってファイルを直接アップロード

---

## 🔗 Dooray Webhook設定

デプロイが完了したら、取得したURLを使ってDooray Webhookを設定：

### じゃんけんゲーム
- **トリガーワード**: `!じゃんけん`
- **URL**: `https://your-app-url.com/janken`
- **メソッド**: POST

### ランキング
- **トリガーワード**: `!ランキング`
- **URL**: `https://your-app-url.com/janken-ranking`
- **メソッド**: POST

---

## 🧪 デプロイ後のテスト

デプロイしたURLでテスト：

```bash
# じゃんけんテスト
curl -X POST https://your-app-url.com/janken \
  -H "Content-Type: application/json" \
  -d '{"text":"グー","userId":"test","userName":"テスト"}'

# ランキングテスト
curl -X POST https://your-app-url.com/janken-ranking \
  -H "Content-Type: application/json" \
  -d '{}'
```

ブラウザでもテスト可能：
```
https://your-app-url.com/test
```

---

## 💡 簡単にGitHubにアップロードする方法

1. **GitHub Desktop をインストール**（GUIで簡単）
   - https://desktop.github.com

2. **新しいリポジトリを作成**
   - "Create a New Repository on your hard drive"
   - プロジェクトフォルダを選択

3. **Publish repository**
   - "Publish repository" ボタンをクリック

4. **デプロイサービスに接続**
   - Render/RailwayでこのGitHubリポジトリを選択

---

## ⚠️ 注意事項

- **Render Free Plan**: 15分間使用がない場合、スリープします（最初のアクセス時に数秒かかる）
- **Railway Free Plan**: 月500時間の無料枠
- **Glitch Free Plan**: プロジェクトは5分間非アクティブ後にスリープ
- **Replit Free Plan**: 常時稼働ではないが、アクセス時に自動起動

---

## 🎉 完了！

デプロイが完了したら、Dooray Messengerで以下を試してみてください：

```
!じゃんけん グー
!じゃんけん チョキ
!じゃんけん パー
!ランキング
```

楽しいじゃんけんゲームをお楽しみください！ 🎮
