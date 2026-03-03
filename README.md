# 中国乒乓球 静态演示站

简单静态网站，包含：
- `index.html` — 主页
- `history.html` — 发展历程
- `achievements.html` — 成就
- `techniques.html` — 技巧

本地预览：在工程根目录中运行一个静态服务器，例如：

```
# Python 3
python -m http.server 8000

# 或（Windows PowerShell）
Start-Process "http://localhost:8000/index.html"
```

然后在浏览器打开 `http://localhost:8000`。

部署到 GitHub Pages（自动化说明）

1. 在 GitHub 新建一个仓库（例如 `pingpong-site`）。
2. 将本地代码初始化并推送到仓库：

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

3. 本仓库包含一个 GitHub Actions 工作流（`.github/workflows/gh-pages.yml`），它会在你将代码推送到 `main` 分支后，将站点发布到 `gh-pages` 分支并触发 Pages 构建。Pages 地址通常为：

```
https://USERNAME.github.io/REPO
```

将上面 URL 中的 `USERNAME` 与 `REPO` 替换为你的 GitHub 用户名和仓库名。

注意：如果你需要我直接把仓库推到 GitHub 并完成部署，我可以帮你完成这一步（需要你的 GitHub 仓库权限或一个具有 `repo` 权限的 Personal Access Token）。
