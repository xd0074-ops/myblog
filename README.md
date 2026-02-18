# 📝 个人博客系统

一个现代化的个人博客系统，支持文章发布、分类管理、后台管理等功能。

## ✨ 特性

### 前台功能
- 📖 博客首页 - 展示所有已发布的文章
- 📄 文章详情页 - 阅读完整文章内容
- 🏷️ 分类导航 - 按分类浏览文章
- 👀 阅读统计 - 自动记录文章阅读量
- 📱 响应式设计 - 支持手机、平板、电脑

### 后台管理
- 🔐 安全登录 - JWT 认证，仅管理员可访问
- ✍️ 文章编辑器 - 富文本编辑
- 📤 文章管理 - 发布、编辑、删除文章
- 📂 分类管理 - 创建、删除文章分类
- 🎨 现代化 UI - 简洁美观的界面

## 🚀 快速开始

### 方式 1：本地开发

```bash
# 安装依赖
pnpm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入你的 Supabase 配置

# 启动开发服务器
pnpm run dev

# 访问
# 前台：http://localhost:5000
# 后台：http://localhost:5000/admin
```

### 方式 2：部署到 Vercel（推荐）

📖 **详细部署指南请查看：[VERCEL_DEPLOY_GUIDE.md](VERCEL_DEPLOY_GUIDE.md)**

**快速部署：**
1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量：
   - `JWT_SECRET` - JWT 密钥
   - `SUPABASE_URL` - Supabase 项目 URL
   - `SUPABASE_ANON_KEY` - Supabase anon key
4. 点击部署，3 分钟完成！

---

## 📦 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript 5
- **UI**: Tailwind CSS 4 + shadcn/ui
- **数据库**: Supabase (PostgreSQL)
- **认证**: JWT + bcrypt
- **部署**: Vercel（免费）

---

## 🗄️ 数据库设计

### users 表 - 管理员
```sql
- id: 管理员 ID
- username: 用户名
- password: 密码（加密）
- created_at: 创建时间
```

### articles 表 - 文章
```sql
- id: 文章 ID
- title: 标题
- slug: URL 标识
- content: 内容（HTML）
- summary: 摘要
- category_id: 分类 ID
- is_published: 是否已发布
- view_count: 阅读量
- created_at: 创建时间
- updated_at: 更新时间
- published_at: 发布时间
```

### categories 表 - 分类
```sql
- id: 分类 ID
- name: 分类名称
- slug: URL 标识
- description: 描述
- created_at: 创建时间
```

---

## 🎯 使用说明

### 首次使用

1. **初始化管理员账号**
   - 访问 `/admin/login`
   - 点击"创建管理员账号"
   - 输入用户名和密码

2. **创建分类**（可选）
   - 登录后台 `/admin`
   - 点击"管理分类"
   - 创建文章分类

3. **发布文章**
   - 点击"新建文章"
   - 填写标题、内容
   - 勾选"立即发布"
   - 点击"发布文章"

### 文章编辑器支持

- 标题和摘要
- 富文本内容（支持 HTML）
- 自动生成 URL slug
- 草稿/发布状态切换

---

## 📂 项目结构

```
.
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # 后台管理
│   │   │   ├── login/         # 登录页
│   │   │   ├── article/       # 文章管理
│   │   │   └── categories/    # 分类管理
│   │   ├── article/           # 文章详情页
│   │   ├── api/               # API 路由
│   │   └── page.tsx           # 首页
│   ├── components/            # UI 组件
│   ├── lib/                   # 工具函数
│   └── storage/               # 数据存储
│       └── database/          # 数据库配置
├── .env.example               # 环境变量示例
├── vercel.json               # Vercel 配置
└── package.json              # 依赖配置
```

---

## 🔐 环境变量

创建 `.env` 文件并配置：

```env
# JWT 密钥（必填）
JWT_SECRET=your-super-secret-jwt-key

# Supabase 配置（必填）
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here

# 节点环境
NODE_ENV=development
```

---

## 📝 开发计划

- [ ] 支持图片上传
- [ ] 文章评论功能
- [ ] 文章搜索功能
- [ ] 标签系统
- [ ] RSS 订阅
- [ ] 网站统计

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📄 许可证

MIT License

---

## 💬 联系方式

如有问题，请提交 Issue 或联系开发者。

---

**享受写作，记录生活！** ✨
