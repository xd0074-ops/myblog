# 🚀 个人博客系统 - Vercel 部署指南

本文档将指导你如何将个人博客系统免费部署到 Vercel 平台。

## 📋 前置准备

在开始部署之前，你需要准备以下账号：

1. **GitHub 账号** - 用于代码托管
   - 注册地址：https://github.com/signup

2. **Vercel 账号** - 用于免费托管
   - 注册地址：https://vercel.com/signup
   - 可以用 GitHub 账号直接登录

3. **Supabase 账号** - 用于数据库
   - 注册地址：https://supabase.com/signup
   - 注册一个免费账号即可

---

## 🗄️ 第一步：配置 Supabase 数据库

### 1.1 创建 Supabase 项目

1. 登录 Supabase 控制台
2. 点击 **"New Project"**
3. 填写项目信息：
   - **Name**: `my-blog` (或其他你喜欢的名字)
   - **Database Password**: 设置一个强密码（记住这个密码！）
   - **Region**: 选择距离你最近的区域
   - **Pricing Plan**: 选择 **Free**（免费版）
4. 点击 **"Create new project"**
5. 等待 1-2 分钟，项目创建完成

### 1.2 获取 Supabase 连接信息

项目创建完成后：

1. 进入项目仪表板
2. 点击左侧菜单的 **"Project Settings"**（⚙️ 图标）
3. 点击 **"API"** 标签
4. 找到以下信息并记录下来：

```
Project URL: https://xxxxxxxxx.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**这两个信息非常重要，后面配置 Vercel 时需要用到！**

### 1.3 同步数据库表结构

数据库已经自动创建了以下表（在沙箱环境中已完成）：
- `users` - 管理员表
- `articles` - 文章表
- `categories` - 分类表

无需手动创建表结构，数据库已就绪！

---

## 📦 第二步：准备代码并推送到 GitHub

### 2.1 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角 **+** 按钮
3. 选择 **"New repository"**
4. 填写仓库信息：
   - **Repository name**: `my-blog`（或其他名字）
   - **Description**: `个人博客系统`
   - 设置为 **Public**（公开）或 **Private**（私有）
   - **Initialize with README**: 可以勾选，也可以不勾选
5. 点击 **"Create repository"**

### 2.2 推送代码到 GitHub

**如果你有本地代码：**

```bash
# 在项目根目录执行
git init
git add .
git commit -m "Initial commit: 个人博客系统"
git branch -M main

# 关联到你的 GitHub 仓库（替换下面的 URL）
git remote add origin https://github.com/你的用户名/my-blog.git
git push -u origin main
```

**如果没有本地代码，直接在 GitHub 网页上操作：**

1. 在 GitHub 仓库页面点击 **"Upload files"**
2. 上传项目文件夹中的所有文件
3. 在底部输入提交信息：`Initial commit: 个人博客系统`
4. 点击 **"Commit changes"**

---

## 🚀 第三步：部署到 Vercel

### 3.1 导入项目到 Vercel

1. 登录 Vercel：https://vercel.com/dashboard
2. 点击 **"Add New..."** → **"Project"**
3. Vercel 会自动连接你的 GitHub
4. 找到你的博客仓库（例如：`my-blog`）
5. 点击 **"Import"**

### 3.2 配置项目

在项目配置页面，填写以下信息：

#### 项目名称
- **Project Name**: `my-blog`（这将是你的域名前缀）
- 最终访问地址：`https://my-blog.vercel.app`

#### 环境变量（Environment Variables）

在 **"Environment Variables"** 部分添加以下三个变量：

| Name | Value | 说明 |
|------|-------|------|
| `JWT_SECRET` | `your-super-secret-jwt-key-change-in-production` | JWT 密钥，建议改为随机字符串 |
| `SUPABASE_URL` | `https://xxxxxxxxx.supabase.co` | 从 Supabase 获取的 Project URL |
| `SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` | 从 Supabase 获取的 anon key |

**如何生成安全的 JWT_SECRET？**
- 可以使用随机字符串生成器
- 例如：`https://randomkeygen.com/` 生成一个 64 字符的随机字符串

### 3.3 开始部署

1. 确认所有配置无误
2. 点击 **"Deploy"** 按钮
3. 等待 2-3 分钟，Vercel 会自动构建和部署

### 3.4 部署完成

部署成功后，你会看到：
- ✅ **Deployment successful!**
- 🎉 域名：`https://my-blog.vercel.app`

点击这个链接，你的博客就上线了！

---

## 🎯 第四步：初始化管理员账号

1. 访问你的博客后台：
   ```
   https://my-blog.vercel.app/admin/login
   ```

2. 点击页面底部的 **"创建管理员账号"** 按钮

3. 在弹出的提示框中输入：
   - **用户名**：例如 `admin`
   - **密码**：至少 6 位字符

4. 点击确定，管理员账号创建成功！

5. 使用刚创建的账号密码登录后台

---

## ✅ 第五步：开始使用

### 登录后台
- 访问：`https://my-blog.vercel.app/admin`
- 输入用户名和密码登录

### 创建文章
1. 点击"新建文章"
2. 填写标题、内容
3. 勾选"立即发布"
4. 点击"发布文章"

### 访问前台
- 访问：`https://my-blog.vercel.app/`
- 查看你发布的所有文章

---

## 🔄 如何更新博客

当你修改代码后，更新很简单：

### 方式 1：自动部署（推荐）

1. 修改代码后，推送到 GitHub：
   ```bash
   git add .
   git commit -m "更新内容"
   git push
   ```

2. Vercel 会自动检测到更新，自动重新部署（约 1-2 分钟）

### 方式 2：手动触发部署

1. 登录 Vercel 控制台
2. 进入你的项目
3. 点击 **"Deployments"**
4. 点击右上角的 **"Redeploy"**

---

## 🛠️ 常见问题

### Q1: 部署失败怎么办？

**检查清单：**
- ✅ 确认 GitHub 仓库是公开的（或者 Vercel 有权限访问）
- ✅ 确认环境变量配置正确
- ✅ 查看 Vercel 的部署日志，点击失败的部署查看错误信息

### Q2: 登录后闪退？

**解决方案：**
- 检查 `JWT_SECRET` 环境变量是否配置
- 确保 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY` 正确
- 尝试清除浏览器缓存后重新登录

### Q3: 如何绑定自定义域名？

1. 在 Vercel 项目中点击 **"Settings"** → **"Domains"**
2. 输入你的域名（例如：`www.yourdomain.com`）
3. 按照提示配置 DNS 记录

### Q4: 数据库数据会丢失吗？

**不会！**
- Supabase 数据库与 Vercel 是独立的
- 重新部署不会影响数据库数据
- 只有你主动删除 Supabase 项目才会丢失数据

### Q5: Vercel 完全免费吗？

**是的！Vercel 免费版包含：**
- ✅ 无限项目
- ✅ 每月 100GB 带宽
- ✅ 每月 1000 次 Serverless Function 调用
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ Git 集成

对于个人博客来说，完全够用！

---

## 📞 需要帮助？

如果遇到问题：

1. 查看 Vercel 部署日志
2. 查看 Supabase 控制台的日志
3. 确认所有环境变量配置正确

---

## 🎉 部署完成！

恭喜！你的个人博客系统已经成功部署到 Vercel，全球都可以访问！

**下一步：**
- 发布你的第一篇文章
- 分享你的博客链接给朋友
- 自定义博客的样式和内容

祝你使用愉快！🚀
