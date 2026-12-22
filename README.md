# 重原的桌面（G-MTL's Desksapce）

一个安静的个人博客页面：左侧是文件树抽屉，右侧是 Markdown 正文区域。当前首页文章为《到底谁还搞个人博客啊》。

正文以 `<script type="text/markdown" id="md-about-blog">` 的形式内嵌在 `index.html` 中，直接双击 `index.html` 即可阅读。正文和字体都在本地；外链视频的封面、作者信息与播放需要联网。

## 打开方式

- 直接双击 `index.html`。文字与字体不需要联网，也不需要启动服务器。
- 也可以把整个文件夹部署到 GitHub Pages 等静态托管服务。

## 当前内容

- 文件树根目录下，独立页面《到底谁还搞个人博客啊》（文件树里显示为 `到底谁还搞个人博客啊`，不显示 `.md` 后缀）。
- 首次打开、点击左上角品牌名，都会进入这篇文章（`#/post/about-blog`）。
- 文中的 Bilibili 外链视频会显示为封面卡片，封面、标题、作者和时长来自视频元数据。
- 文末的 Bilibili、YouTube、小红书、抖音主页链接会显示为账号卡片；MakerWorld 的国内站与英文站链接围绕圆形图标左右排布，在电脑端位于账号卡网格左侧、宽度与普通账号卡一致。
- 品牌区图像与浏览器 favicon 使用多米诺照片生成的 `assets/icon.png` 和 `assets/favicon.png`。
- `主题 / 子主题`、`新主题` 三个空文件夹仍保留在 `app.js` 的 `TREE` 定义中，但目前会从文件树里隐藏；把 `HIDE_EMPTY_FOLDERS` 改为 `false` 即可恢复显示。
- 桌面端侧边栏可收起；宽度不超过 960px 时变成左侧抽屉。
- 侧边栏底部有“设置”入口（`#/settings`），可以切换界面语言（简体中文 / English）和颜色模式（浅色 / 深色 / 跟随系统）。
- 文件夹展开状态、桌面端侧边栏收起状态、主题偏好和界面语言保存在 `localStorage`。

## 文件结构

```text
.
├─ index.html                 页面骨架、图标、内嵌文章（md-about-blog）
├─ 到底谁还搞个人博客啊.md     文章原文（保留作可编辑的源文件）
├─ README.md
├─ preview/
│  ├─ desktop-light.png       桌面端预览
│  ├─ mobile-light.png        移动端预览
│  ├─ video-card.png          外链视频卡片预览
│  ├─ profile-links.png       桌面端账号主页卡片预览
│  ├─ profile-links-mobile.png 移动端账号主页卡片预览
│  ├─ makerworld-hover-left.png  MakerWorld 左侧悬停
│  └─ makerworld-hover-right.png MakerWorld 右侧悬停
└─ assets/
   ├─ style.css               色板、布局、文件树、设置页与 Markdown 样式
   ├─ app.js                  文件树、抽屉、路由、设置、界面语言与 Markdown 渲染
   ├─ icon.png                品牌图与 apple-touch-icon（512×512）
   ├─ favicon.png             浏览器 favicon（64×64）
   ├─ fonts.css               HTTP 环境下的 woff2 字体声明
   ├─ fonts-inline.css        file:// 环境下的内嵌字体（data URL）
   └─ fonts/
      ├─ HarmonyOS_Sans_SC_Regular.subset.woff2
      ├─ HarmonyOS_Sans_SC_Medium.subset.woff2
      ├─ HarmonyOS_Sans_SC_Bold.subset.woff2
      └─ LICENSE.txt
```

## 修改与添加文章

页面实际读取的是 `index.html` 底部对应的 `<script type="text/markdown">`。目录里的 `.md` 文件是原文源文件：改完源文件后，需要把相同内容同步到 `index.html` 里对应的标签；也可以直接编辑内嵌内容。

新增文章时：

1. 在 `index.html` 的 `</body>` 之前加入一段 Markdown：

```html
<script type="text/markdown" id="md-first-post">
## 从这里开始

正文……
</script>
```

2. 在 `assets/app.js` 顶部的 `TREE` 里加一个文章节点：

```js
{
  type: "post",
  slug: "first-post",              // 地址栏使用的短名
  file: "第一篇文章.md",            // 源文件名（显示时自动去掉 .md）
}
```

`id` 必须是 `md-` 加 `slug`。`file` 填源文件名，文件树和浏览器标签页标题都会自动去掉 `.md` 后缀；如果想换一个显示名称，可以在节点上额外加 `title` 字段。Markdown 里的 H1 会直接渲染为正文大标题。

`TREE` 中的顺序决定点击品牌名时默认打开哪篇文章；目前 `about-blog` 排在第一位，所以它是初始文章。文章之间可以用 `post:` 链接跳转：

```markdown
继续阅读 [另一篇文章](post:another-post)。
```

## 界面设置

侧边栏底部的“设置”打开 `#/settings` 页面；在电脑端，如果当前已经位于设置页，再次点击“设置”会回到进入设置前的页面（通过浏览器历史返回）。外观和语言都通过下拉菜单选择：

- **外观**：浅色、深色、跟随系统。选中后立即切换，并写入 `localStorage` 的 `zydesk-framework-theme`。
- **语言**：简体中文 / English。界面文案（侧边栏、设置页、按钮、空状态、卡片说明等）会立即切换，并写入 `localStorage` 的 `zydesk-framework-language`；文章正文与文件名保持原样。

下拉菜单采用 MD3 暴露式下拉结构：按钮内显示当前值和对应图标，展开后菜单高亮选中项并显示勾选，选项附带说明文字。设置项图标与菜单图标使用 Material Symbols Rounded（24px，包括 `palette`、`light_mode`、`dark_mode`、`brightness_auto`、`language`、`arrow_drop_down`、`check` 和 `settings`），颜色、状态层、圆角和阴影沿用页面现有的 MD3 色板与 token。

`index.html` 头部的内联脚本会在首次绘制前读取已保存的主题和语言，避免刷新时闪烁；未保存过外观偏好时使用“跟随系统”。在“跟随系统”模式下，系统亮暗变化会实时同步到页面和 `<meta name="theme-color">`。

## 删除线与转义

原文导出时带有被反斜杠转义的删除线标记，例如 `\~\~标题党致歉\~\~`。页面在读取内嵌内容时会把这种写法还原为 `~~标题党致歉~~` 并渲染成删除线；其他反斜杠转义继续按 Markdown 规则显示。

## 外链视频卡片

把视频链接单独放在一行，或者放一段单行 `<iframe>`，页面会把它渲染为与外链卡片一致的样式。支持：

- **Bilibili**：`https://www.bilibili.com/video/BV…`，或 `player.bilibili.com/player.html?bvid=…` 形式的 iframe。原文 iframe 中的 `\&` 转义写法也能识别。
- **YouTube**：`watch?v=…`、`youtu.be/…`、`shorts/…`、`embed/…` 及对应的 iframe。
- **Vimeo**：`vimeo.com/…` 及对应的 iframe。

卡片上方显示视频封面，封面图铺满卡片顶部，点击封面后在原位加载播放器；下方左侧的 58px 正方形区域会按识别到的平台显示 Bilibili / YouTube / Vimeo 的品牌图标，点击图标或标题可以打开原视频（移动端正方形为 50px）。图标区域在悬停或聚焦时，状态层会贴合卡片左下角，形成只有左下角为圆角的类四边形。Bilibili 的标题、作者、封面和时长通过公开元数据接口获取，YouTube / Vimeo 使用 oEmbed。接口不可用时卡片仍会显示，并用链接文字或平台名占位。

解析规则从简：目前只识别**独占一行**的视频链接和**单行** iframe；正文句子中或列表项里的视频链接保持普通链接，B站短链 `b23.tv`、`av` 号以及多行 iframe 暂不转换。

## 账号主页卡片

把账号主页链接单独放在一行（支持 `[名称](URL)`、`\[名称](URL)`、`<URL>` 或裸 URL），页面会把它渲染成圆角描边的横向卡片：左侧是平台品牌色着色、内含平台图标的圆形区域，右侧上方是账号名，下方是平台名。同一行内连续的主页链接（中间可以有空行）会合并为一组，并排显示。解析器会先还原链接行里的 `\[`、`\]`、`\_` 转义。

目前解析：

- **Bilibili 个人空间**：`https://space.bilibili.com/<UID>`、`https://www.bilibili.com/space/<UID>`。
- **YouTube 频道**：`https://www.youtube.com/@<handle>`，以及 `/channel/<id>`、`/c/<name>`、`/user/<name>`。
- **小红书主页**：`https://www.xiaohongshu.com/user/profile/<id>`。
- **抖音主页**：`https://www.douyin.com/user/<sec_uid>`。
- **MakerWorld**：单独一行写 `[左侧名称](第一链接)\[右侧名称](第二链接)`，例如 `[G-MTL](https://makerworld.com.cn/zh/@…)\[G-MTL](https://makerworld.com/en/@…)`。两侧可以分别写自己的名称，第二个方括号也可以不写反斜杠；此前支持的 `(第一链接)\[名称](第二链接)` 和 `[名称](第一链接)(第二链接)` 写法仍兼容。这一行会渲染为一张 MakerWorld 账号卡：圆形 MakerWorld 图标固定在中间，第一个链接在左，第二个链接在右，两边分别标注“中文站”和“English”。

普通主页链接的文字（方括号里的内容）作为卡片标题，平台名作为第二行；只写 URL 时以平台名加“主页”兜底。当前示例写在文章末尾的“你可以通过以下链接关注我：”下面。卡片带 MD3 状态层、悬停描边和键盘焦点环；窄屏会缩小圆形图标与字号，普通卡片仍保持两列并排。MakerWorld 卡在电脑端占账号网格的左列，宽度与普通账号卡一致；窄屏时横跨两列，图标仍然居中。两侧链接自身的内边距一直伸到卡片中线，进入图标区域，但左右链接互不重叠；72px 的圆形图标底板覆盖在这两段内边距之上，56px 图标与外圈之间保留 8px 间隔。

MakerWorld 卡的两侧链接各自拥有独立的悬停区域：悬停某一侧时，该侧包含 padding 的完整链接区域叠加 7% 品牌色状态层，外框同时出现品牌描边和轻抬阴影，中央图标背景由 15% 增强到 20% 并成为视觉焦点；另一侧保持原样。聚焦 / 按下时该侧状态层为 10%。图标外圈的 8px 圆环在任一侧悬停 / 聚焦 / 按下时与该侧状态层一起亮起；鼠标正对图标圆面时由图标接收指针，两侧链接都不会进入悬停态。停在 8px 圆环内时，按所在半区触发对应一侧的链接悬停。

平台图标中，小红书与抖音使用 [Simple Icons](https://github.com/simple-icons/simple-icons) 的 Xiaohongshu / TikTok 路径（CC0）；MakerWorld 标志取自 [makerworld.com/favicon.ico](https://makerworld.com/favicon.ico)，以内嵌蒙版渲染，仅用于该平台的主页链接卡片。

## 支持哪些 Markdown

标题（H1–H6）、段落、`**加粗**`、`*斜体*`、`~~删除线~~`、`==高亮==`、反斜杠转义、行内代码、围栏代码块（带复制按钮）、引用、有序 / 无序列表、任务清单、嵌套列表、表格（兼容行与行之间带空行的导出格式）、链接、图片、分隔线，以及上面列出的外链视频卡片和账号主页卡片。

## 视觉调整

颜色、圆角、阴影和字体都在 `assets/style.css` 顶部：

- 浅色主题：`:root`
- 深色主题：`html[data-theme="dark"]`
- 当前色板以图标图片的暖色部分为准：暖陶土橙作为主色、琥珀色作为辅助色、莓红作为点缀，表面使用暖米白 / 暖黑，代码块使用深莓黑。
- 主要修改 `--primary`、`--primary-container`、`--secondary-container`、`--tertiary`、`--surface` 等变量即可换一套主色。

`index.html` 头部的内联脚本会根据已保存的主题偏好（否则按 `prefers-color-scheme`）设置 `data-theme`；在“跟随系统”模式下，`app.js` 会监听系统主题变化并同步 `<meta name="theme-color">`。

## 字体说明

`assets/fonts/` 中是 HarmonyOS Sans SC 子集字体，覆盖 GB2312 常用汉字、全站用字及常用标点。字体授权见 `assets/fonts/LICENSE.txt`，来源为华为 HarmonyOS 设计资源：

- <https://developer.huawei.com/consumer/cn/design/resource-V1/>
- <https://m3.material.io/>

直接双击打开时使用 `fonts-inline.css` 里的内嵌字体；通过 HTTP 打开时使用 `fonts.css` 与旁边的 woff2 文件。如果新增内容用到了子集之外的生僻字，可以换回完整字体，并同步更新这两份字体声明。

## 快捷键与无障碍

- `Esc`：关闭移动端侧边栏抽屉。
- 页面开头有“跳到正文”链接。
- 文件树使用原生按钮与链接，文件夹自带 `aria-expanded`，当前文章和当前设置页带 `aria-current="page"`。
- 设置页的下拉菜单使用按钮 + `role="listbox"` 结构：Enter / Space 打开，方向键及 Home / End 移动，Enter / Space 选择，Esc 关闭并回到按钮，Tab 关闭；切换语言后焦点回到语言下拉按钮。
