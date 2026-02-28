#!/bin/bash

# BEE Log - 簡単デザイン更新スクリプト
# このスクリプトを使うと、デザインの更新がとても簡単になります

echo "🎨 BEE Log デザイン更新スクリプト"
echo "=================================="

# 色の定義
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# エラー処理
set -e

echo -e "${BLUE}📋 利用可能なオプション:${NC}"
echo "1. デザイン設定ファイルを編集"
echo "2. CSS変数を更新"
echo "3. カラーテーマをプリセットから選択"
echo "4. フォントを変更"
echo "5. 完了（GitHubにプッシュ）"
echo ""

# オプションを選択
read -p "どの作業を行いますか？（1-5）: " choice

case $choice in
    1)
        echo -e "${YELLOW}📝 design.jsonを編集しています...${NC}"
        if command -v code &> /dev/null; then
            code config/design.json
        elif command -v nano &> /dev/null; then
            nano config/design.json
        else
            echo "エディタを開けません。手動で config/design.json を編集してください。"
        fi
        ;;
    
    2)
        echo -e "${YELLOW}🎨 CSS変数を更新しています...${NC}"
        echo "CSS変数の例："
        echo "--color-primary: #6366F1"
        echo "--color-background: #F8F9FE"
        echo ""
        read -p "編集したいCSSファイル（css/style.css）を開きますか？（y/n）: " open_css
        
        if [[ $open_css == "y" ]]; then
            if command -v code &> /dev/null; then
                code css/style.css
            elif command -v nano &> /dev/null; then
                nano css/style.css
            else
                echo "エディタを開けません。手動で css/style.css を編集してください。"
            fi
        fi
        ;;
    
    3)
        echo -e "${YELLOW}🌈 カラーテーマを選択しています...${NC}"
        echo "1. オリジナル（紫系）"
        echo "2. ブルー系"
        echo "3. グリーン系"
        echo "4. オレンジ系"
        echo "5. ピンク系"
        
        read -p "テーマを選択（1-5）: " theme
        
        case $theme in
            1)
                echo '{"colors": {"primary": "#6366F1", "background": "#F8F9FE"}}' > config/design.json
                ;;
            2)
                echo '{"colors": {"primary": "#3B82F6", "background": "#EFF6FF"}}' > config/design.json
                ;;
            3)
                echo '{"colors": {"primary": "#10B981", "background": "#F0FDF4"}}' > config/design.json
                ;;
            4)
                echo '{"colors": {"primary": "#F59E0B", "background": "#FFFBEB"}}' > config/design.json
                ;;
            5)
                echo '{"colors": {"primary": "#EC4899", "background": "#FDF2F8"}}' > config/design.json
                ;;
            *)
                echo "無効な選択です"
                exit 1
                ;;
        esac
        echo -e "${GREEN}✅ テーマを適用しました${NC}"
        ;;
    
    4)
        echo -e "${YELLOW}🔤 フォントを変更しています...${NC}"
        echo "1. Noto Sans JP（デフォルト）"
        echo "2. M PLUS 1p"
        echo "3. 游ゴシック"
        echo "4. Helvetica"
        
        read -p "フォントを選択（1-4）: " font
        
        case $font in
            1)
                sed -i 's/"fontFamily":.*$/"fontFamily": "'\''Noto Sans JP'\''",/' config/design.json
                ;;
            2)
                sed -i 's/"fontFamily":.*$/"fontFamily": "'\''M PLUS 1p'\''",/' config/design.json
                ;;
            3)
                sed -i 's/"fontFamily":.*$/"fontFamily": "'\''游ゴシック'\''",/' config/design.json
                ;;
            4)
                sed -i 's/"fontFamily":.*$/"fontFamily": "'\''Helvetica'\''",/' config/design.json
                ;;
            *)
                echo "無効な選択です"
                exit 1
                ;;
        esac
        echo -e "${GREEN}✅ フォントを変更しました${NC}"
        ;;
    
    5)
        echo -e "${YELLOW}📤 GitHubにプッシュしてデプロイしています...${NC}"
        
        # Gitの変更を確認
        if [[ -n $(git status -s) ]]; then
            echo "変更を検出しました。コミットします..."
            git add .
            read -p "コミットメッセージを入力: " commit_msg
            git commit -m "$commit_msg"
        fi
        
        # GitHubにプッシュ
        read -p "GitHubにプッシュしますか？（y/n）: " push_confirm
        if [[ $push_confirm == "y" ]]; then
            git push origin main
            echo -e "${GREEN}✅ GitHubにプッシュしました${NC}"
            echo -e "${BLUE}🚀 Netlifyで自動デプロイが開始されます${NC}"
        else
            echo "プッシュをスキップしました。手動でプッシュしてください。"
        fi
        ;;
    
    *)
        echo -e "${RED}無効な選択です${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}🎉 デザイン更新が完了しました！${NC}"
echo ""
echo -e "${BLUE}次のステップ:${NC}"
echo "1. ローカルでプレビュー確認（オプション）"
echo "2. GitHubにプッシュして本番反映"
echo "3. Netlify管理画面でデプロイ状況を確認"
echo ""
echo -e "${YELLOW}💡 ヒント:${NC}"
echo "- 次回からは 'bash update-design.sh' で簡単に更新できます"
echo "- または、GitHub Webインターフェースから直接編集も可能です"