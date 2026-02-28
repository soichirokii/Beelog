# BEE Log - 課外活動検索プラットフォーム

## 🎯 プロジェクト概要

「BEE Log」は、学生向けの課外活動（コンテスト、インターン、ボランティアなど）を一括検索できるWebアプリケーションです。

## 🚀 開発ワークフロー（推奨）

### 🔄 自動デプロイ環境（GitHub + Netlify）

**⚡ もう手動アップロードは不要！**

1. **GitHubにプッシュするだけ** → 自動的にNetlifyにデプロイ
2. **ローカルで即座に確認** → 開発用サーバーでリアルタイム更新
3. **デザイン開発ツール付き** → 色やフォントをリアルタイムで調整

### 📋 セットアップ（3分で完了）

#### 1. GitHubリポジトリ作成
```bash
# 新しいリポジトリを作成
git init
git add .
git commit -m "Initial commit: BEE Log platform"

# GitHubにプッシュ（GitHub CLI使用）
gh repo create bee-log --public --push
```

#### 2. NetlifyとGitHub連携
1. [Netlifyダッシュボード](https://app.netlify.com)にアクセス
2. 「New site from Git」→「GitHub」を選択
3. `bee-log`リポジトリを選択
4. 以下の設定：
   - **Branch**: `main`
   - **Build command**: `echo 'Static site'`
   - **Publish directory**: `.`
5. 「Deploy site」

**完了！** 🎉 これでGitHubにプッシュするだけで自動デプロイされます。

#### 3. ローカル開発環境
```bash
# 依存関係インストール（初回のみ）
npm install

# 開発サーバー起動
npm run dev

# ブラウザで開く
open http://localhost:3000

# デザイン開発ツール付きで開く
open http://localhost:3000/?dev=true
```

## 🎨 デザイン更新方法（超簡単）

### ✅ パターン1: 簡単な色変更（30秒）

1. `config/design.json`を開く
2. 色を変更：
```json
{
  "colors": {
    "primary": "#FF6B6B",  // 新しい色に変更！
    "background": "#F8F9FE"
  }
}
```
3. 保存 → 自動的にブラウザで反映！

### ✅ パターン2: リアルタイム調整（開発モード）

**開発モードで開く：**
```
http://localhost:3000/?dev=true
```

**使える機能：**
- 🎨 **カラーピッカー**: 色をリアルタイムで変更
- 📏 **スペーシング調整**: 余白をスライダーで調整
- 📝 **ライブCSSエディタ**: 直接CSSを編集
- 🎯 **レイアウトグリッド**: Ctrl+Gで表示切替

**ショートカットキー:**
- `Ctrl+G`: グリッド表示切替
- `Ctrl+E`: CSSエディタ表示切替

### ✅ パターン3: 大規模なデザイン変更

1. **新しいブランチを作成:**
```bash
git checkout -b feature/new-design
```

2. **デザインを更新:**
   - `css/style.css`: 基本スタイル
   - `css/components.css`: コンポーネント別
   - `config/design.json`: 設定値

3. **ローカルで確認:**
```bash
npm run dev
```

4. **問題なければコミット＆プッシュ:**
```bash
git add .
git commit -m "Update: New design system"
git push origin feature/new-design
```

5. **Pull Requestを作成してマージ**

## 📁 ファイル構造

```
bee-log/
├── index.html              # メインHTML（シンプル構造）
├── css/
│   ├── style.css          # ベーススタイル（CSS変数）
│   └── components.css     # コンポーネント別スタイル
├── js/
│   ├── design.js          # デザインシステム管理
│   ├── app-init.js       # メインアプリケーション
│   ├── dev-tools.js      # デザイン開発ツール
│   └── modules/          # モジュール化された機能
├── config/
│   ├── design.json       # デザイン設定（ココを変えるだけ！）
│   └── data-config.json # データ設定
├── dev-server.js         # ローカル開発サーバー
├── package.json          # npmスクリプト定義
└── netlify.toml         # Netlify設定
```

## 🎯 重要：デザインは`config/design.json`だけ変えればOK！

```json
{
  "colors": {
    "primary": "#6366F1",           // メインカラー
    "background": "#F8F9FE",         // 背景色
    "category": {
      "contest": "#EF4444",          // コンテスト用
      "internship": "#3B82F6"        // インターン用
    }
  },
  "typography": {
    "fontFamily": "'Noto Sans JP'"   // フォント
  }
}
```

## 📊 データソース（Googleスプレッドシート）

**スプシの変更は一番簡単！**

1. Googleスプレッドシートを作成
2. ファイル→公開→ウェブページとして公開
3. CSV形式でURLを取得
4. `js/modules/data.js`のURLを差し替えるだけ

**スプシ例:**
| title | organizer | category | description | tags | deadline |
|-------|-------------|----------|-------------|------|----------|
| ビジネスコンテスト | 経済団体 | contest | 学生向けビジネスコンテスト | ビジネス,起業 | 2024-12-31 |

## 🌟 主な機能

- ✅ **キーワード検索**（タイトル・主催者・概要・タグ）
- ✅ **カテゴリフィルター**（6種類のカテゴリ）
- ✅ **締切カウントダウン**（7日以内は赤色強調）
- ✅ **FEATURED表示**（注目の活動をハイライト）
- ✅ **レスポンシブ対応**（スマホ・タブレット）
- ✅ **モーダル詳細表示**（詳細をポップアップで）
- ✅ **リアルタイムデザイン変更**（開発モード時）

## 🚀 今すぐ始める（超簡単）

### 1. コマンド3つで環境構築
```bash
git clone https://github.com/YOUR_USERNAME/bee-log.git
cd bee-log
npm install && npm run dev
```

### 2. ブラウザで開く
```
http://localhost:3000/?dev=true
```

### 3. デザインを楽しむ
- 色を変える → `config/design.json`
- 細かく調整 → 開発モードのツールを使用
- 大きく変更 → 新しいブランチを作成

### 4. 公開
```bash
git add .
git commit -m "Update: New design"
git push origin main  # 自動的にNetlifyに反映！
```

## 🎨 デザイン更新のまとめ

| 更新内容 | 方法 | 時間 |
|---------|------|------|
| 色を変える | `config/design.json`を編集 | 30秒 |
| フォントを変える | CSS変数を変更 | 1分 |
| 細かい調整 | 開発モードでリアルタイム調整 | 5分 |
| 大規模変更 | 新しいブランチで作業 | 30分 |

**🎉 これで、デザイン更新が楽しくなりました！**

---

**Quick Start:** `npm install && npm run dev` → 開く → `config/design.json`を編集 → 完了！