# dsh-workbench-panel

给 [DeepSeek Harness](https://github.com/deepseek-ai) 桌面版加一个右侧「工作区」面板：像 Cursor 那样，边和 agent 聊天边看代码、改代码、把代码片段丢进对话。

> 这是自己维护的一版（内核 fork 自 `@jiyr0119/dsh-workspace-explorer` 0.10.0，之后做了大量改造：不分页、拖动吸附、内嵌查找、自动刷新、git 状态、选中即引用等）。

## 功能

- **目录树 + 代码预览**：点文件看内容，带语法高亮，大文件不分页（最多 4000 行）
- **面板可拖动**：拖标题栏移动，靠近左右边缘 48px 自动吸附停靠，左边缘拖动可改宽度，双击标题栏切换停靠侧
- **预览区查找**：预览头右侧输入框，`Enter` / `Shift+Enter` 上下条，`Esc` 清空，全部命中高亮
- **选中即引用**：预览里选中若干行 → 右键「插入引用」，输入框会出现 `@路径 L12-30`（可继续编辑）
- **插入内容**：右键「插入内容」把选中的代码原文贴进对话
- **外部改动自动刷新**：你在编辑器里改完文件，面板自动重载并提示「文件已更新 · 已重载」
- **git 胶囊**：预览头显示当前分支 · 提交短哈希 · 相对时间 · 是否有未提交改动
- **轻编辑**：预览里点「编辑」可直接改文本并保存（有未保存提示）

## 安装

前置：装了 DSH 桌面版，并且至少启动过一次（这样 `~/.dsh/profiles/desktop` 才会存在）。

### 方式零：git clone（推荐）

```bash
git clone https://github.com/2426834555-ui/dsh-workbench-panel.git
cd dsh-workbench-panel
node install.mjs
```

clone 下来就是当前发布版，`package.json` 里的版本号是唯一权威；`lib/` 里是已构建产物，**不需要再 build**。目录内没有任何备份文件，`.gitattributes` 已把换行钉成 LF，各家 `core.autocrlf` 设置不同也不会导致内容 diff。

### 方式一：npm

```bash
npx dsh-workbench-panel
```

> ⚠️ npm 上的 `dsh-workbench-panel` 仍停在 **0.1.1**，远落后于本仓库（当前 **1.0.1**，多了终端页、内嵌查找、git 胶囊等）。想要现在的界面请用方式零。

它会把包装进 `~/.dsh/plugins/`、在 profile 的 `node_modules` 里建软链、并把插件注册进 `dsh.profile.bundles`。

### 方式二：下载 zip

1. 解压到任意目录，例如 `C:\tools\dsh-workbench-panel`
2. 在该目录里执行：

```bash
node install.mjs
```

### 两种方式共同的收尾

**完全退出 DSH 桌面版再重新打开**（不是刷新页面 —— 这是宿主侧插件，必须重启进程）。

打开对话，输入框右侧会多一个「工作区」按钮，点它选一个目录。

有多个 profile 时加 `--profile 你的profile名`。

## 卸载

```bash
node install.mjs --remove
```

然后重启 DSH。

## 说明

- 全本地运行：文件读写只在你选定的目录内（服务端校验相对路径，不允许 `..` 逃逸），不联网、不上传。
- 数据都存本地：面板宽度/停靠侧存在浏览器 localStorage，隐藏目录等设置存在 DSH profile 的 config 里。
- 与 DSH 其他插件无耦合；卸载不会影响对话历史。
- **面板占位冲突**：本插件和 `@jiyr0119/dsh-workspace-explorer` 都往同一个右侧面板位注册，两个同时留在 `dsh.profile.bundles` 里会互相抢——表面现象就是面板 Tab 有时是「文件 / 终端」，有时变成「文件 / 设置」加一个 Star 横幅。要稳定用本插件，先把 explorer 卸掉。
