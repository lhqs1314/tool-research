# 快速开始指南 🚀

## 5分钟快速体验

### 步骤1: 启动开发服务器（1分钟）

```bash
cd tool-research-site
pnpm start
```

浏览器会自动打开 `http://localhost:3000`

### 步骤2: 查看效果（2分钟）

#### 首页体验
- ✅ 查看新的深灰+金色配色
- ✅ 查看简洁大气的Hero区域
- ✅ 查看统计数据展示（66+ 文档 | 20+ 分类）
- ✅ 查看3个特性卡片
- ✅ 点击"开始探索"按钮 → 应该正常跳转
- ✅ 点击"AI开发工具"按钮 → 应该正常跳转

#### 主题切换
- ✅ 点击右上角的🌓图标切换深色/浅色模式
- ✅ 浅色模式：白底+深灰文字+金色点缀
- ✅ 深色模式：黑底+金色主题

#### 导航测试
- ✅ 点击导航栏"📚 工具文档"
- ✅ 在侧边栏展开任意分类
- ✅ 点击任意文档查看内容

#### 交互效果
- ✅ Hover按钮 → 上浮+阴影
- ✅ Hover卡片 → 上浮+阴影+金色边框
- ✅ 滚动页面 → 流畅动画

### 步骤3: 移动端测试（2分钟）

按 `F12` 打开开发者工具，切换到手机模式：

- ✅ 首页响应式布局
- ✅ 按钮堆叠显示
- ✅ 统计数据适配
- ✅ 侧边栏抽屉式显示
- ✅ 字号自动缩放

---

## 10分钟完整测试

### 测试清单

#### 首页（2分钟）
- [ ] 标题显示正常："工具调研知识库"
- [ ] 副标题显示正常
- [ ] 2个按钮显示正常（开始探索、AI开发工具）
- [ ] 统计数据显示：66+ | 20+ | 100+
- [ ] 3个特性卡片显示完整
- [ ] 所有按钮可点击，跳转正常

#### 导航栏（2分钟）
- [ ] Logo和标题显示
- [ ] "📚 工具文档"链接正常
- [ ] 主题切换按钮正常
- [ ] GitHub图标显示（如有）
- [ ] 移动端汉堡菜单正常

#### 文档页面（3分钟）
- [ ] AI工具全景图 → 可正常访问
- [ ] AI辅助开发工具 → 可正常访问
- [ ] 开发者效能工具 → 可正常访问
- [ ] 代码质量与安全工具 → 可正常访问
- [ ] 随机测试其他5个分类 → 都可正常访问

#### 侧边栏（2分钟）
- [ ] 所有分类显示正常
- [ ] 展开/折叠功能正常
- [ ] 点击文档链接正常跳转
- [ ] 当前页面高亮显示
- [ ] 滚动条显示正常

#### Footer（1分钟）
- [ ] 3列布局显示正常
- [ ] 所有链接可点击
- [ ] "AI工具全景"链接正常
- [ ] "代码质量与安全"链接正常
- [ ] GitHub链接正常

---

## 构建测试（5分钟）

### 步骤1: 执行构建

```bash
pnpm build
```

### 步骤2: 检查构建结果

期望看到：
```
✔ Client build successful
✔ Server build successful
Success! Generated static files in "build"
```

### 步骤3: 预览构建结果

```bash
pnpm serve
```

访问 `http://localhost:3000`，验证生产版本。

---

## 常见问题

### Q1: 首页链接404？
**A**: 已修复！现在所有链接都是正确的。

### Q2: 配色不对？
**A**: 已更新！现在是深灰+金色专业配色。

### Q3: 构建失败？
**A**: 所有slug问题已修复，构建应该成功。如失败，查看 `FIXES.md`。

### Q4: 某个文档打不开？
**A**: 检查文档slug是否正确，应该是 `/docs/分类名` 格式。

---

## 性能检查

### 使用Chrome DevTools

1. 打开 `F12` → `Lighthouse`
2. 点击"Generate report"
3. 期望评分：
   - Performance: 90+
   - Accessibility: 95+
   - Best Practices: 95+
   - SEO: 95+

---

## 部署前检查

### ✅ 检查清单

- [ ] 本地开发正常 (`pnpm start`)
- [ ] 构建成功 (`pnpm build`)
- [ ] 生产预览正常 (`pnpm serve`)
- [ ] 所有链接正常工作
- [ ] 深色/浅色模式正常
- [ ] 移动端适配正常
- [ ] 性能评分良好
- [ ] 无控制台错误

### 🚀 开始部署

#### 方式1: Vercel（推荐）

```bash
# 1. 安装Vercel CLI
npm i -g vercel

# 2. 部署
vercel --prod
```

#### 方式2: GitHub Pages

```bash
# 1. 修改docusaurus.config.ts中的organizationName和projectName
# 2. 部署
GIT_USER=<your-username> pnpm deploy
```

#### 方式3: Netlify

1. 推送代码到GitHub
2. 在Netlify导入项目
3. 构建命令: `pnpm build`
4. 发布目录: `build`

---

## 快速命令参考

```bash
# 开发
pnpm start              # 启动开发服务器
pnpm build              # 构建生产版本
pnpm serve              # 预览构建结果

# 文档管理
pnpm convert            # 转换markdown（已完成，无需再次运行）
pnpm sync               # 转换并构建

# 部署
pnpm full-deploy        # 交互式部署（推荐）
pnpm deploy             # GitHub Pages部署

# 维护
pnpm clear              # 清除缓存
pnpm typecheck          # TypeScript类型检查
```

---

## 文件说明

| 文件 | 说明 |
|------|------|
| `README.md` | 项目说明 |
| `DESIGN.md` | 设计文档 |
| `FIXES.md` | 修复说明 |
| `SOP.md` | 标准操作流程 |
| `CHANGELOG.md` | 更新日志 |
| `QUICK_START.md` | 本文件 |

---

## 技术支持

### 遇到问题？

1. 查看 `FIXES.md` - 问题修复说明
2. 查看 `README.md` - 项目文档
3. 查看 `SOP.md` - 故障排除

### 需要自定义？

1. 查看 `DESIGN.md` - 设计文档
2. 修改 `src/css/custom.css` - 样式
3. 修改 `src/pages/index.tsx` - 首页
4. 修改 `docusaurus.config.ts` - 配置

---

## 下一步

### ✅ 所有测试通过？

恭喜！可以开始部署了：

```bash
# 推荐使用Vercel（最简单）
vercel --prod
```

### ⚠️ 发现问题？

1. 查看 `FIXES.md`
2. 检查控制台错误
3. 清除缓存重试: `pnpm clear && pnpm start`

---

**创建时间**: 2025-12-15
**当前版本**: 1.1.0
**预计测试时间**: 5-15分钟

祝使用愉快！🎉
