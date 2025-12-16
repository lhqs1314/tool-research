#!/bin/bash

# Markdown文件夹转Docusaurus - 一键部署脚本
# 用途：自动化完成文档转换、构建、部署流程

set -e  # 遇到错误立即退出

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_message() {
    local color=$1
    local message=$2
    echo -e "${color}${message}${NC}"
}

# 检查命令是否存在
check_command() {
    if ! command -v $1 &> /dev/null; then
        print_message $RED "❌ 错误: $1 未安装"
        exit 1
    fi
}

# 主流程
main() {
    print_message $BLUE "
╔═══════════════════════════════════════════╗
║   📚 Docusaurus 自动化部署脚本           ║
╚═══════════════════════════════════════════╝
"

    # 步骤1: 检查依赖
    print_message $YELLOW "⏳ 步骤1/5: 检查依赖..."
    check_command "pnpm"
    check_command "node"
    print_message $GREEN "✓ 依赖检查通过"
    echo ""

    # 步骤2: 转换markdown文件
    print_message $YELLOW "⏳ 步骤2/5: 转换markdown文件..."
    pnpm tsx scripts/convert-markdown.ts
    print_message $GREEN "✓ 文件转换完成"
    echo ""

    # 步骤3: 安装依赖（如有更新）
    print_message $YELLOW "⏳ 步骤3/5: 检查并更新依赖..."
    pnpm install
    print_message $GREEN "✓ 依赖已更新"
    echo ""

    # 步骤4: 构建网站
    print_message $YELLOW "⏳ 步骤4/5: 构建网站..."
    pnpm build
    print_message $GREEN "✓ 网站构建成功"
    echo ""

    # 步骤5: 部署选项
    print_message $YELLOW "⏳ 步骤5/5: 准备部署..."
    echo "请选择部署方式:"
    echo "  1) 本地预览 (pnpm serve)"
    echo "  2) GitHub Pages"
    echo "  3) Vercel"
    echo "  4) 跳过部署"
    echo ""
    read -p "请输入选项 (1-4): " deploy_option

    case $deploy_option in
        1)
            print_message $BLUE "🌐 启动本地预览..."
            pnpm serve
            ;;
        2)
            print_message $BLUE "📤 部署到 GitHub Pages..."
            if [ -z "$GIT_USER" ]; then
                read -p "请输入GitHub用户名: " GIT_USER
                export GIT_USER
            fi
            pnpm deploy
            ;;
        3)
            print_message $BLUE "📤 部署到 Vercel..."
            if ! command -v vercel &> /dev/null; then
                print_message $RED "请先安装Vercel CLI: npm i -g vercel"
                exit 1
            fi
            vercel --prod
            ;;
        4)
            print_message $YELLOW "⏭️  跳过部署"
            ;;
        *)
            print_message $RED "❌ 无效选项"
            exit 1
            ;;
    esac

    echo ""
    print_message $GREEN "
╔═══════════════════════════════════════════╗
║   ✨ 部署流程完成！                       ║
╚═══════════════════════════════════════════╝
"
}

# 执行主流程
main
