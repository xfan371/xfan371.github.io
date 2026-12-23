# Xfan World

[访问博客](https://xfan371.github.io/) · Hexo 8 / EJS / JavaScript

`source` 保存文章和自定义主题；`main` 只放 GitHub Pages 使用的静态网页。请在 source 分支编辑，不要直接改 main。

## 换电脑后恢复

安装 Node.js 22 或 24 和 Git，在新的目录中运行：

```sh
git clone -b source https://github.com/xfan371/xfan371.github.io.git MyBlog
cd MyBlog
npm ci
npm run server
```

浏览器打开 http://localhost:4000 。按 Ctrl+C 停止预览。

## 维护

- 文章：`source/_posts/`，建议明确写上 date 以保持原网址。
- 模板：`themes/xfan-world/layout/`；样式、答题逻辑和工具：`themes/xfan-world/source/`。
- 本地生成：`npm run build`。生成目录 `public/` 无需提交到 source。
- 备份修改：先 `git status`，确认公开内容后选择具体路径 `git add`，然后 `git commit -m "更新博客"`、`git push origin source`。
- 备份源码不会自动发布 main。发布前先检查远程 main 是否有其他人更新，不要强制覆盖远程历史。

心理自评使用 IPIP 公开题库的本站中文试译，仅用于自我观察；原始题目和计分来源见各测试说明。
