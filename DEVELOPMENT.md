# BEE Log

## 開発環境セットアップ

### 1. リポジトリのクローン
```bash
git clone [your-repository-url]
cd bee-log
```

### 2. ローカル開発サーバー
```bash
# Pythonを使用した簡易サーバー
python -m http.server 8000
# または
python3 -m http.server 8000

# または Node.js
npx http-server -p 8000
```

### 3. ブラウザで確認
```
http://localhost:8000
```

### 4. デプロイ
```bash
# メインブランチにプッシュすると自動デプロイ
git add .
git commit -m "Update design"
git push origin main
```

## プロジェクト構造

```
bee-log/
├── index.html              # メインHTML（最小構造）
├── css/
│   ├── style.css          # ベーススタイル（CSS変数）
│   └── components.css     # コンポーネントスタイル
├── js/
│   ├── design.js          # デザインシステム管理
│   ├── app-init.js       # アプリケーション初期化
│   └── modules/         # モジュール化された機能
├── config/
│   └── design.json       # デザイン設定ファイル
├── netlify.toml          # Netlify設定
└── .github/
    └── workflows/
        └── deploy.yml    # GitHub Actions自動デプロイ
```

## 更新方法

### スプレッドシート更新
Googleスプレッドシートを編集するだけで自動反映

### デザイン更新
1. `config/design.json`を編集
2. またはCSS変数を直接編集
3. GitHubにプッシュ→自動デプロイ

### 大きな変更
1. ローカルで開発・確認
2. GitHubにプッシュ
3. 自動的に本番環境に反映

## 注意事項
- すべてのファイルは相対パスで参照
- JavaScriptはES6モジュール形式
- デザイン設定は即座に反映される