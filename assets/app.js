/* ==========================================================================
   重原的桌面（G-MTL's Desksapce）· 个人博客
   文章正文以 <script type="text/markdown"> 内嵌在 index.html，运行时读取并渲染。
   ========================================================================== */
(() => {
  "use strict";

  const DEFAULT_LANGUAGE = "zh-CN";
  const SUPPORTED_LANGUAGES = ["zh-CN", "en"];
  const THEME_PREFERENCES = ["system", "light", "dark"];

  const UI_TEXT = {
    "zh-CN": {
      siteName: "重原的桌面",
      siteFullName: "重原的桌面（G-MTL's Desksapce）",
      brandTitle: "重原的桌面",
      brandSub: "G-MTL's Desksapce",
      brandHome: "重原的桌面（G-MTL's Desksapce）· 首页",
      skipToContent: "跳到正文",
      sidebarLabel: "内容导航",
      closeSidebar: "关闭侧边栏",
      openSidebar: "打开侧边栏",
      collapseSidebar: "收起侧边栏",
      expandSidebar: "展开侧边栏",
      files: "文件",
      articleTree: "文章文件树",
      expandAll: "全部展开",
      collapseAll: "全部收起",
      expandAllAria: "展开全部文件夹",
      collapseAllAria: "收起全部文件夹",
      settings: "设置",
      emptyFolder: "空文件夹",
      emptyTitle: "还没有文章",
      emptyText: "在文件树中选择文章，或添加第一篇 Markdown。",
      missingTitle: "内容缺失",
      missingContent: "还没有在 index.html 中嵌入 {name} 的正文。",
      profileHome: "{provider} 主页",
      profileGroup: "账号主页",
      providerVideo: "{provider} 视频",
      playVideo: "播放视频：{title}",
      videoFallback: "视频",
      openVideoOn: "在 {provider} 打开原视频",
      platformBilibili: "Bilibili",
      platformYouTube: "YouTube",
      platformVimeo: "Vimeo",
      platformXiaohongshu: "小红书",
      platformDouyin: "抖音",
      makerWorldGroup: "MakerWorld 主页",
      makerWorldSite: "MakerWorld 中文站",
      makerWorldMetaChinese: "中文站",
      makerWorldMetaEnglish: "English",
      copy: "复制",
      copied: "已复制",
      copyFailed: "复制失败",
      copyCode: "复制代码",
      taskDone: "已完成",
      taskTodo: "未完成",
      settingsEyebrow: "偏好设置",
      settingsTitle: "设置",
      settingsLead: "选择界面语言与外观。更改会自动保存在这个浏览器中。",
      appearance: "外观",
      appearanceDesc: "选择亮色或暗色模式，也可以跟随系统。",
      themeLight: "浅色",
      themeLightMeta: "明亮清爽",
      themeDark: "深色",
      themeDarkMeta: "夜间阅读更舒适",
      themeSystem: "跟随系统",
      themeSystemMeta: "自动同步设备外观",
      language: "语言",
      languageDesc: "切换页面上的界面文字，文章正文保持不变。",
      languageZh: "简体中文",
      languageZhMeta: "Chinese (Simplified)",
      languageEn: "English",
      languageEnMeta: "English",
      settingsFootnote: "更改立即生效，并会自动保存在当前浏览器。",
    },
    en: {
      siteName: "G-MTL's Desksapce",
      siteFullName: "G-MTL's Desksapce",
      brandTitle: "G-MTL's Desksapce",
      brandSub: "Gravity-MaTeriaL",
      brandHome: "G-MTL's Desksapce · Home",
      skipToContent: "Skip to content",
      sidebarLabel: "Content navigation",
      closeSidebar: "Close sidebar",
      openSidebar: "Open sidebar",
      collapseSidebar: "Collapse sidebar",
      expandSidebar: "Expand sidebar",
      files: "Files",
      articleTree: "Article file tree",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      expandAllAria: "Expand all folders",
      collapseAllAria: "Collapse all folders",
      settings: "Settings",
      emptyFolder: "Empty folder",
      emptyTitle: "No articles yet",
      emptyText: "Choose an article from the file tree, or add your first Markdown file.",
      missingTitle: "Missing content",
      missingContent: "The content for {name} has not been embedded in index.html yet.",
      profileHome: "{provider} profile",
      profileGroup: "Profile links",
      providerVideo: "{provider} video",
      playVideo: "Play video: {title}",
      videoFallback: "Video",
      openVideoOn: "Open original video on {provider}",
      platformBilibili: "Bilibili",
      platformYouTube: "YouTube",
      platformVimeo: "Vimeo",
      platformXiaohongshu: "Xiaohongshu",
      platformDouyin: "Douyin",
      makerWorldGroup: "MakerWorld profiles",
      makerWorldSite: "MakerWorld Chinese site",
      makerWorldMetaChinese: "Chinese site",
      makerWorldMetaEnglish: "English",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Copy failed",
      copyCode: "Copy code",
      taskDone: "Done",
      taskTodo: "Not done",
      settingsEyebrow: "Preferences",
      settingsTitle: "Settings",
      settingsLead: "Choose the interface language and appearance. Changes are saved automatically in this browser.",
      appearance: "Appearance",
      appearanceDesc: "Choose light or dark mode, or match your system.",
      themeLight: "Light",
      themeLightMeta: "Bright and clear",
      themeDark: "Dark",
      themeDarkMeta: "Easier on the eyes at night",
      themeSystem: "System",
      themeSystemMeta: "Matches your device",
      language: "Language",
      languageDesc: "Change the interface text. Article content stays as written.",
      languageZh: "简体中文",
      languageZhMeta: "Chinese (Simplified)",
      languageEn: "English",
      languageEnMeta: "English",
      settingsFootnote: "Changes apply immediately and are saved in this browser.",
    },
  };

  function interpolate(template, values = {}) {
    return String(template).replace(/\{(\w+)\}/g, (match, key) =>
      values[key] === undefined ? match : String(values[key])
    );
  }

  function t(key, values) {
    const table = UI_TEXT[language] || UI_TEXT[DEFAULT_LANGUAGE];
    const template = table[key] !== undefined ? table[key] : UI_TEXT[DEFAULT_LANGUAGE][key];
    return template === undefined ? key : interpolate(template, values);
  }

  /* 侧边栏文件树。post 的 file 是源文件名，侧边栏显示时去掉 .md 后缀；
     正文从 index.html 里 id 为 md-<slug> 的内嵌 Markdown 读取。
     显示名称默认取文件名去掉 .md，也可以在节点上用 title 覆盖。 */
  const TREE = [
    {
      type: "folder",
      id: "root",
      name: "重原的桌面",
      children: [
        {
          type: "post",
          slug: "about-blog",
          file: "到底谁还搞个人博客啊.md",
        },
        {
          type: "folder",
          id: "theme",
          name: "主题",
          children: [
            {
              type: "folder",
              id: "subtopic",
              name: "子主题",
              children: [],
            },
          ],
        },
        {
          type: "folder",
          id: "new-theme",
          name: "新主题",
          children: [],
        },
      ],
    },
  ];

  // 暂时隐藏没有文章的文件夹（连同只包含空文件夹的父级）。
  // 以后想恢复显示，把这里改成 false 即可。
  const HIDE_EMPTY_FOLDERS = true;

  function pruneEmptyFolders(nodes) {
    return nodes.flatMap((node) => {
      if (node.type !== "folder") return [node];
      const children = pruneEmptyFolders(node.children || []);
      return children.length ? [{ ...node, children }] : [];
    });
  }

  const VISIBLE_TREE = HIDE_EMPTY_FOLDERS ? pruneEmptyFolders(TREE) : TREE;

  const DEFAULT_EXPANDED = ["root", "theme"];
  const STORAGE_KEYS = {
    folders: "zydesk-framework-folders",
    collapsed: "zydesk-framework-sidebar-collapsed",
    theme: "zydesk-framework-theme",
    language: "zydesk-framework-language",
  };

  /* ------------------------------------------------------------------------
     DOM
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const body = document.body;
  const dom = {
    sidebar: document.getElementById("sidebar"),
    scrim: document.getElementById("scrim"),
    mainShell: document.getElementById("mainShell"),
    topCrumb: document.getElementById("topCrumb"),
    menuBtn: document.getElementById("menuBtn"),
    drawerClose: document.getElementById("drawerClose"),
    toggleAll: document.getElementById("toggleAll"),
    tree: document.getElementById("tree"),
    article: document.getElementById("article"),
    themeColorMeta: document.getElementById("themeColorMeta"),
    main: document.getElementById("main"),
    settingsLink: document.getElementById("settingsLink"),
  };

  /* ------------------------------------------------------------------------
     Tree index
     ------------------------------------------------------------------------ */
  const postsBySlug = new Map();
  const postPath = new Map();
  const postParentFolders = new Map();
  const postOrder = [];
  const allFolderIds = [];

  function walkTree(nodes, folderNames = [], folderIds = []) {
    for (const node of nodes) {
      if (node.type === "folder") {
        allFolderIds.push(node.id);
        walkTree(node.children, [...folderNames, node.name], [...folderIds, node.id]);
      } else if (node.type === "post") {
        postsBySlug.set(node.slug, node);
        postOrder.push(node.slug);
        postPath.set(node.slug, folderNames);
        postParentFolders.set(node.slug, folderIds);
      }
    }
  }
  walkTree(VISIBLE_TREE);

  function postFileName(post) {
    return String(post.file).split(/[\\/]/).pop();
  }

  function postTitle(post) {
    if (post.title) return post.title;
    return postFileName(post).replace(/\.md$/i, "");
  }

  function readEmbeddedMarkdown(slug) {
    const node = document.getElementById(`md-${slug}`);
    if (!node) return null;
    return node.textContent
      .replace(/\r\n?/g, "\n")
      .replace(/^\n+/, "")
      .replace(/\s+$/, "")
      // Some Markdown exports escape strikethrough markers. Restore them so
      // \~\~text\~\~ displays as a proper strikethrough in the article.
      .replace(/\\~\\~/g, "~~");
  }

  /* ------------------------------------------------------------------------
     Storage & utilities
     ------------------------------------------------------------------------ */
  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // 存储不可用时，文件夹状态只保存在当前页面。
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      switch (character) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        default:
          return "&#39;";
      }
    });
  }

  function icon(name, extraClass = "") {
    const cls = `ic${extraClass ? " " + extraClass : ""}`;
    return `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }

  /* ------------------------------------------------------------------------
     External video cards
     ------------------------------------------------------------------------ */
  const VIDEO_PROVIDERS = {
    bilibili: { labelKey: "platformBilibili", icon: "bilibili" },
    youtube: { labelKey: "platformYouTube", icon: "youtube" },
    vimeo: { labelKey: "platformVimeo", icon: "vimeo" },
  };
  const PROFILE_PROVIDERS = {
    bilibili: { labelKey: "platformBilibili", icon: "bilibili" },
    youtube: { labelKey: "platformYouTube", icon: "youtube" },
    xiaohongshu: { labelKey: "platformXiaohongshu", icon: "xiaohongshu" },
    douyin: { labelKey: "platformDouyin", icon: "douyin" },
  };
  const videoMetaCache = new Map();
  let bilibiliJsonpCounter = 0;

  function normalizeVideoUrl(rawUrl) {
    return String(rawUrl || "")
      .trim()
      .replace(/\\+&/g, "&")
      .replace(/&amp;/g, "&");
  }

  // Some editors save link markup with escaped brackets/underscores, for
  // example \[name](url) or @GMTL\_PJECHO\_CN. Restore those only for the
  // standalone link lines that the card parsers inspect.
  function normalizeLinkLine(line) {
    return String(line || "")
      .trim()
      .replace(/\\\[/g, "[")
      .replace(/\\\]/g, "]")
      .replace(/\\_/g, "_");
  }

  function parseVideoUrl(rawUrl) {
    const value = normalizeVideoUrl(rawUrl);
    if (!/^(?:https?:)?\/\//i.test(value)) return null;

    let url;
    try {
      url = new URL(value.startsWith("//") ? `https:${value}` : value);
    } catch (error) {
      return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase().replace(/^www\./, "");

    if (host === "bilibili.com" || host.endsWith(".bilibili.com")) {
      const pathMatch = url.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      const bvid = (pathMatch && pathMatch[1]) || url.searchParams.get("bvid");
      if (bvid && /^BV[0-9A-Za-z]+$/i.test(bvid)) {
        const rawPage = Number(url.searchParams.get("p") || url.searchParams.get("page") || "1");
        return {
          provider: "bilibili",
          id: bvid,
          page: Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1,
        };
      }
    }

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      if (id && /^[A-Za-z0-9_-]{6,}$/.test(id)) {
        return { provider: "youtube", id, page: 1 };
      }
    }

    if (
      host === "youtube.com" ||
      host.endsWith(".youtube.com") ||
      host === "youtube-nocookie.com" ||
      host.endsWith(".youtube-nocookie.com")
    ) {
      let id = url.pathname === "/watch" ? url.searchParams.get("v") : null;
      if (!id) {
        const pathMatch = url.pathname.match(/^\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{6,})/);
        if (pathMatch) id = pathMatch[1];
      }
      if (id && /^[A-Za-z0-9_-]{6,}$/.test(id)) {
        return { provider: "youtube", id, page: 1 };
      }
    }

    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const id = url.pathname
        .split("/")
        .reverse()
        .find((segment) => /^\d+$/.test(segment));
      if (id) return { provider: "vimeo", id, page: 1 };
    }

    return null;
  }

  function videoPageUrl(video) {
    if (video.provider === "bilibili") {
      return `https://www.bilibili.com/video/${video.id}${
        video.page > 1 ? `?p=${video.page}` : ""
      }`;
    }
    if (video.provider === "youtube") {
      return `https://www.youtube.com/watch?v=${video.id}`;
    }
    if (video.provider === "vimeo") {
      return `https://vimeo.com/${video.id}`;
    }
    return "#";
  }

  function videoEmbedUrl(video) {
    if (video.provider === "bilibili") {
      return `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(
        video.id
      )}&page=${video.page || 1}&autoplay=1&high_quality=1&danmaku=0`;
    }
    if (video.provider === "youtube") {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        video.id
      )}?autoplay=1&rel=0`;
    }
    if (video.provider === "vimeo") {
      return `https://player.vimeo.com/video/${encodeURIComponent(video.id)}?autoplay=1`;
    }
    return "";
  }

  function parseVideoLine(line) {
    const trimmed = normalizeLinkLine(line);
    if (!trimmed) return null;

    const iframe = trimmed.match(/^<iframe\b([^>]*)>\s*<\/iframe>$/i);
    if (iframe) {
      const src = iframe[1].match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const rawSrc = src && (src[1] || src[2] || src[3] || "");
      const video = rawSrc && parseVideoUrl(rawSrc);
      return video ? { video, title: "" } : null;
    }

    const link = trimmed.match(/^\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)$/);
    if (link) {
      const video = parseVideoUrl(link[2]);
      return video ? { video, title: link[1].trim() } : null;
    }

    const angle = trimmed.match(/^<((?:https?:)?\/\/[^>\s]+)>$/i);
    if (angle) {
      const video = parseVideoUrl(angle[1]);
      return video ? { video, title: "" } : null;
    }

    const bare = trimmed.match(/^((?:https?:)?\/\/[^\s]+)$/i);
    if (bare) {
      const video = parseVideoUrl(bare[1]);
      return video ? { video, title: "" } : null;
    }

    return null;
  }

  /* ------------------------------------------------------------------------
     Profile / social link cards
     ------------------------------------------------------------------------ */
  function normalizeProfileUrl(rawUrl) {
    return String(rawUrl || "")
      .trim()
      .replace(/\\_/g, "_")
      .replace(/\\+&/g, "&")
      .replace(/&amp;/g, "&");
  }

  function parseProfileUrl(rawUrl) {
    const value = normalizeProfileUrl(rawUrl);
    if (!/^(?:https?:)?\/\//i.test(value)) return null;

    let url;
    try {
      url = new URL(value.startsWith("//") ? `https:${value}` : value);
    } catch (error) {
      return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase().replace(/^www\./, "");

    // Bilibili personal space: space.bilibili.com/<mid> and /space/<mid>.
    if (host === "space.bilibili.com") {
      const idMatch = url.pathname.match(/^\/(\d+)(?:\/|$)/);
      if (idMatch) {
        return {
          provider: "bilibili",
          id: idMatch[1],
          pageUrl: `https://space.bilibili.com/${idMatch[1]}`,
        };
      }
    }

    if (host === "bilibili.com" || host.endsWith(".bilibili.com")) {
      const pathMatch = url.pathname.match(/\/space\/(\d+)(?:\/|$)/);
      if (pathMatch) {
        return {
          provider: "bilibili",
          id: pathMatch[1],
          pageUrl: `https://space.bilibili.com/${pathMatch[1]}`,
        };
      }
    }

    // YouTube channel pages: /@handle, /channel/<id>, /c/<name>, /user/<name>.
    if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      const handleMatch = url.pathname.match(/^\/@[^/]+/);
      const channelMatch = url.pathname.match(/^\/(?:channel|c|user)\/[^/]+/);
      const path = handleMatch ? handleMatch[0] : channelMatch ? channelMatch[0] : "";
      if (path) {
        return {
          provider: "youtube",
          id: path,
          pageUrl: `https://www.youtube.com${path}`,
        };
      }
    }

    // Xiaohongshu profile: /user/profile/<id>.
    if (host === "xiaohongshu.com" || host.endsWith(".xiaohongshu.com")) {
      const idMatch = url.pathname.match(/^\/user\/profile\/([^/]+)(?:\/|$)/);
      if (idMatch) {
        return {
          provider: "xiaohongshu",
          id: idMatch[1],
          pageUrl: `https://www.xiaohongshu.com/user/profile/${idMatch[1]}`,
        };
      }
    }

    // Douyin profile: /user/<sec_uid>.
    if (host === "douyin.com" || host.endsWith(".douyin.com")) {
      const idMatch = url.pathname.match(/^\/user\/([^/]+)(?:\/|$)/);
      if (idMatch) {
        return {
          provider: "douyin",
          id: idMatch[1],
          pageUrl: `https://www.douyin.com/user/${idMatch[1]}`,
        };
      }
    }

    return null;
  }

  function profileCardHtml(profile, title = "") {
    const provider = PROFILE_PROVIDERS[profile.provider];
    if (!provider) return "";

    const providerName = t(provider.labelKey);
    const label = String(title || "").trim();
    const name = label || t("profileHome", { provider: providerName });

    return `<a class="profile-link" href="${escapeHtml(
      profile.pageUrl
    )}" target="_blank" rel="noopener noreferrer" data-profile-provider="${escapeHtml(
      profile.provider
    )}" title="${escapeHtml(name)} · ${escapeHtml(providerName)}">
      <span class="profile-icon" aria-hidden="true">${icon(provider.icon)}</span>
      <span class="profile-text">
        <span class="profile-title">${escapeHtml(name)}</span>
        <span class="profile-meta">${escapeHtml(providerName)}</span>
      </span>
    </a>`;
  }

  function parseProfileLine(line) {
    const trimmed = normalizeLinkLine(line);
    if (!trimmed) return null;

    const link = trimmed.match(/^\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)$/);
    if (link) {
      const profile = parseProfileUrl(link[2]);
      return profile ? { profile, title: link[1].trim() } : null;
    }

    const angle = trimmed.match(/^<((?:https?:)?\/\/[^>\s]+)>$/i);
    if (angle) {
      const profile = parseProfileUrl(angle[1]);
      return profile ? { profile, title: "" } : null;
    }

    const bare = trimmed.match(/^((?:https?:)?\/\/[^\s]+)$/i);
    if (bare) {
      const profile = parseProfileUrl(bare[1]);
      return profile ? { profile, title: "" } : null;
    }

    return null;
  }

  /* MakerWorld uses one shared icon with a profile link on each side. */
  function parseMakerWorldUrl(rawUrl) {
    const value = normalizeProfileUrl(rawUrl);
    if (!/^(?:https?:)?\/\//i.test(value)) return null;

    let url;
    try {
      url = new URL(value.startsWith("//") ? `https:${value}` : value);
    } catch (error) {
      return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "makerworld.com" && host !== "makerworld.com.cn") return null;

    const handleMatch = url.pathname.match(/\/@([^/]+)(?:\/|$)/);
    if (!handleMatch) return null;
    const localeMatch = url.pathname.match(/^\/([a-zA-Z]{2}(?:-[a-zA-Z]{2})?)(?=\/|$)/);

    return {
      provider: "makerworld",
      id: handleMatch[1],
      locale: localeMatch ? localeMatch[1].toLowerCase() : "",
      pageUrl: `${url.origin}${url.pathname.replace(/\/+$/, "")}`,
    };
  }

  function makerWorldLocaleKind(locale) {
    const value = String(locale || "").toLowerCase();
    if (value === "zh" || value.startsWith("zh-")) return "zh";
    if (value === "en" || value.startsWith("en-")) return "en";
    return value ? value.toUpperCase() : "";
  }

  function parseMakerWorldLine(line) {
    const trimmed = normalizeLinkLine(line);
    if (!trimmed) return null;

    // Preferred form: two adjacent Markdown links, one per side. The second
    // opening bracket is often saved as \[ by the authoring editor.
    // [left label](left URL)\[right label](right URL)
    const twoLinks = trimmed.match(
      /^\[([^\]]*)\]\(([^)\s]+)\)\s*\[([^\]]*)\]\(([^)\s]+)\)$/
    );
    if (twoLinks) {
      const first = parseMakerWorldUrl(twoLinks[2]);
      const second = parseMakerWorldUrl(twoLinks[4]);
      if (first && second) {
        return {
          links: [first, second],
          titles: [twoLinks[1].trim(), twoLinks[3].trim()],
        };
      }
    }

    // Earlier form: (first URL)\[shared label](second URL).
    const sides = trimmed.match(/^\(([^)\s]+)\)\s*\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (sides) {
      const first = parseMakerWorldUrl(sides[1]);
      const second = parseMakerWorldUrl(sides[3]);
      if (first && second) {
        const title = sides[2].trim();
        return { links: [first, second], titles: [title, title] };
      }
    }

    // Oldest form: [shared label](first URL)(second URL).
    const pair = trimmed.match(/^\[([^\]]*)\]\(([^)\s]+)\)\s*\(([^)\s]+)\)$/);
    if (pair) {
      const first = parseMakerWorldUrl(pair[2]);
      const second = parseMakerWorldUrl(pair[3]);
      if (first && second) {
        const title = pair[1].trim();
        return { links: [first, second], titles: [title, title] };
      }
    }

    return null;
  }

  function makerWorldLinkHtml(profile, title, side) {
    const localeKind = makerWorldLocaleKind(profile.locale);
    const name = title || "MakerWorld";
    let siteLabel = "MakerWorld";
    let meta = localeKind || "MakerWorld";
    if (localeKind === "zh") {
      siteLabel = t("makerWorldSite");
      meta = t("makerWorldMetaChinese");
    } else if (localeKind === "en") {
      siteLabel = "MakerWorld English";
      meta = t("makerWorldMetaEnglish");
    }
    const description = `${siteLabel} · ${name}`;

    return `<a class="makerworld-link makerworld-link-${side}" href="${escapeHtml(
      profile.pageUrl
    )}" target="_blank" rel="noopener noreferrer" data-profile-provider="makerworld" title="${escapeHtml(
      description
    )}" aria-label="${escapeHtml(description)}">
      <span class="profile-title">${escapeHtml(name)}</span>
      <span class="profile-meta">${escapeHtml(meta)}</span>
    </a>`;
  }

  function makerWorldRowHtml(pair) {
    return `<div class="makerworld-links" role="group" aria-label="${escapeHtml(t("makerWorldGroup"))}">
      ${makerWorldLinkHtml(pair.links[0], pair.titles[0], "left")}
      <span class="makerworld-icon-wrap" aria-hidden="true"><span class="makerworld-icon"><span class="makerworld-logo"></span></span></span>
      ${makerWorldLinkHtml(pair.links[1], pair.titles[1], "right")}
    </div>`;
  }

  function videoCardHtml(video, title = "") {
    const provider = VIDEO_PROVIDERS[video.provider];
    if (!provider) return "";

    const providerName = t(provider.labelKey);
    const label = String(title || "").trim();
    const fallbackTitle = label || t("providerVideo", { provider: providerName });
    const playLabel = t("playVideo", { title: fallbackTitle });
    const openLabel = t("openVideoOn", { provider: providerName });
    const pageUrl = videoPageUrl(video);
    const initialThumbnail =
      video.provider === "youtube"
        ? `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`
        : "";

    return `<figure class="video-card" data-video-provider="${
      video.provider
    }" data-video-id="${escapeHtml(video.id)}" data-video-page="${video.page || 1}">
      <button class="video-cover" type="button" aria-label="${escapeHtml(playLabel)}">
        <img class="video-thumb"${
          initialThumbnail ? ` src="${escapeHtml(initialThumbnail)}"` : " hidden"
        } alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="video-provider">${escapeHtml(providerName)}</span>
        <span class="video-duration" hidden></span>
        <span class="video-play-icon" aria-hidden="true">${icon("play")}</span>
      </button>
      <figcaption class="video-info">
        <a class="video-origin" href="${escapeHtml(
          pageUrl
        )}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(
      openLabel
    )}" title="${escapeHtml(openLabel)}">${icon(provider.icon || "link")}</a>
        <span class="video-divider" aria-hidden="true"></span>
        <div class="video-text">
          <a class="video-title" href="${escapeHtml(
            pageUrl
          )}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(
      fallbackTitle
    )}">${escapeHtml(fallbackTitle)}</a>
          <span class="video-author">${escapeHtml(providerName)}</span>
        </div>
      </figcaption>
    </figure>`;
  }

  function formatVideoDuration(seconds) {
    const total = Math.floor(Number(seconds) || 0);
    if (total <= 0) return "";
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    const tail = `${minutes}:${String(secs).padStart(2, "0")}`;
    return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}` : tail;
  }

  async function fetchJson(url) {
    const response = await fetch(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  function requestVideoMeta(video) {
    const key = `${video.provider}:${video.id}`;
    if (videoMetaCache.has(key)) return videoMetaCache.get(key);

    let promise;

    if (video.provider === "bilibili") {
      promise = new Promise((resolve, reject) => {
        const callbackName = `__zydesk_bili_${Date.now()}_${++bilibiliJsonpCounter}`;
        const script = document.createElement("script");
        let settled = false;
        const finish = (payload) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          delete window[callbackName];
          script.remove();
          if (payload) resolve(payload);
          else reject(new Error("Bilibili metadata request failed"));
        };
        const timer = window.setTimeout(() => finish(null), 8000);
        window[callbackName] = (payload) => {
          if (payload && payload.code === 0 && payload.data) finish(payload.data);
          else finish(null);
        };
        script.onerror = () => finish(null);
        script.src = `https://api.bilibili.com/x/web-interface/view?bvid=${encodeURIComponent(
          video.id
        )}&jsonp=jsonp&callback=${callbackName}`;
        document.head.appendChild(script);
      }).then((data) => ({
        title: data.title || "",
        author: (data.owner && data.owner.name) || "",
        thumbnail: data.pic || "",
        duration: data.duration || 0,
      }));
    } else if (video.provider === "youtube") {
      promise = fetchJson(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(
          videoPageUrl(video)
        )}&format=json`
      ).then((data) => ({
        title: data.title || "",
        author: data.author_name || "",
        thumbnail: data.thumbnail_url || "",
      }));
    } else if (video.provider === "vimeo") {
      promise = fetchJson(
        `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(videoPageUrl(video))}`
      ).then((data) => ({
        title: data.title || "",
        author: data.author_name || "",
        thumbnail: data.thumbnail_url || "",
        duration: data.duration || 0,
      }));
    } else {
      return Promise.resolve(null);
    }

    videoMetaCache.set(key, promise);
    promise.catch(() => videoMetaCache.delete(key));
    return promise;
  }

  function applyVideoMeta(card, meta) {
    const title = String(meta.title || "").replace(/\s+/g, " ").trim();
    const titleLink = card.querySelector(".video-title");
    if (title && titleLink) {
      titleLink.textContent = title;
      titleLink.title = title;
      const cover = card.querySelector(".video-cover");
      if (cover) cover.setAttribute("aria-label", t("playVideo", { title }));
    }

    const author = String(meta.author || "").replace(/\s+/g, " ").trim();
    const authorEl = card.querySelector(".video-author");
    if (author && authorEl) authorEl.textContent = author;

    const thumbnail = String(meta.thumbnail || "").trim();
    const thumb = card.querySelector(".video-thumb");
    if (thumbnail && thumb) {
      thumb.src = thumbnail.replace(/^\/\//, "https://").replace(/^http:\/\//i, "https://");
      thumb.hidden = false;
    }

    const duration = formatVideoDuration(meta.duration);
    const durationEl = card.querySelector(".video-duration");
    if (duration && durationEl) {
      durationEl.textContent = duration;
      durationEl.hidden = false;
    }
  }

  function hydrateVideoCards(root) {
    root.querySelectorAll(".video-card").forEach((card) => {
      if (card.dataset.videoHydrated === "1") return;
      card.dataset.videoHydrated = "1";

      const video = {
        provider: card.dataset.videoProvider,
        id: card.dataset.videoId,
        page: Number(card.dataset.videoPage) || 1,
      };

      const thumb = card.querySelector(".video-thumb");
      if (thumb) {
        thumb.addEventListener("error", () => {
          thumb.hidden = true;
          thumb.removeAttribute("src");
        });
        if (thumb.getAttribute("src")) thumb.hidden = false;
      }

      requestVideoMeta(video)
        .then((meta) => {
          if (meta) applyVideoMeta(card, meta);
        })
        .catch(() => {});
    });
  }

  function playVideoCard(card) {
    if (!card || card.classList.contains("is-playing")) return;
    const video = {
      provider: card.dataset.videoProvider,
      id: card.dataset.videoId,
      page: Number(card.dataset.videoPage) || 1,
    };
    const embedUrl = videoEmbedUrl(video);
    const cover = card.querySelector(".video-cover");
    if (!embedUrl || !cover) return;

    const titleEl = card.querySelector(".video-title");
    const title = (titleEl && titleEl.textContent.trim()) || t("videoFallback");
    const player = document.createElement("div");
    player.className = "video-player";

    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.title = title;
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
    );
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    player.appendChild(iframe);

    cover.replaceWith(player);
    card.classList.add("is-playing");
  }

  /* ------------------------------------------------------------------------
     Markdown renderer
     Supports: headings, paragraphs, bold/italic/strike/highlight, inline code,
     fenced code, blockquotes, ordered/unordered/task lists with nesting,
     tables, links/images, horizontal rules.
     ------------------------------------------------------------------------ */
  const LIST_RE = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
  const TABLE_SEP_RE = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/;

  function resolveUrl(raw) {
    const url = String(raw).trim();
    if (/^post:/i.test(url)) {
      const slug = url.slice(5).replace(/^\/+/, "");
      return `#/post/${encodeURIComponent(slug)}`;
    }
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^(#|\/|\.{1,2}\/|assets\/)/i.test(url)) return url;
    return "";
  }

  function applyEmphasis(html) {
    return html
      .replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<del>$1</del>")
      .replace(/==(?=\S)([\s\S]*?\S)==/g, "<mark>$1</mark>")
      .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>")
      .replace(/__(?=\S)([\s\S]*?\S)__/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*(?=\S)([^*\n]*?\S)\*(?!\*)/g, "$1<em>$2</em>");
  }

  function renderInline(raw) {
    let text = String(raw);
    const tokens = [];
    const stash = (html) => {
      tokens.push(html);
      return `\u0000${tokens.length - 1}\u0000`;
    };

    text = text.replace(/`([^`\n]+)`/g, (match, code) =>
      stash(`<code>${escapeHtml(code)}</code>`)
    );

    // Standard backslash escapes (for example \~\~ in a writer's source file).
    // The escaped character is kept as literal text and never parsed as markup.
    text = text.replace(/\\([\\`*_{}\[\]()#+\-.!~|>])/g, (match, character) =>
      stash(escapeHtml(character))
    );

    text = text.replace(
      /!\[([^\]]*)\]\(([^)\s]+)(?:\s+["']([^"']*)["'])?\)/g,
      (match, alt, source) => {
        const url = resolveUrl(source);
        if (!url) return escapeHtml(alt);
        return stash(
          `<img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`
        );
      }
    );

    text = text.replace(
      /\[([^\]]+)\]\(([^)\s]+)(?:\s+["']([^"']*)["'])?\)/g,
      (match, label, href) => {
        const url = resolveUrl(href);
        const labelHtml = applyEmphasis(escapeHtml(label));
        if (!url) return stash(labelHtml);
        const external = /^https?:/i.test(href);
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return stash(`<a href="${escapeHtml(url)}"${attrs}>${labelHtml}</a>`);
      }
    );

    let html = escapeHtml(text);
    html = applyEmphasis(html);

    for (let pass = 0; pass < tokens.length + 2; pass += 1) {
      if (!html.includes("\u0000")) break;
      html = html.replace(/\u0000(\d+)\u0000/g, (match, index) => {
        const token = tokens[Number(index)];
        return token === undefined ? "" : token;
      });
    }
    return html.replace(/\u0000\d+\u0000/g, "");
  }

  function tableSeparatorIndex(lines, index) {
    if (index >= lines.length || !lines[index].includes("|")) return -1;
    let cursor = index + 1;
    // Some editors export tables with a blank line between every row.
    while (cursor < lines.length && !lines[cursor].trim()) cursor += 1;
    if (cursor < lines.length && TABLE_SEP_RE.test(lines[cursor])) return cursor;
    return -1;
  }

  function isTableStart(lines, index) {
    return tableSeparatorIndex(lines, index) !== -1;
  }

  function splitTableRow(row) {
    let text = row.trim();
    if (text.startsWith("|")) text = text.slice(1);
    if (text.endsWith("|")) text = text.slice(0, -1);
    return text.split("|").map((cell) => cell.trim());
  }

  function parseList(lines, start) {
    const first = lines[start].match(LIST_RE);
    const baseIndent = first[1].length;
    const ordered = /\d+\./.test(first[2]);
    let html = ordered ? "<ol>" : "<ul>";
    let index = start;

    while (index < lines.length) {
      const line = lines[index];
      const match = line.match(LIST_RE);
      if (!match) break;
      const indent = match[1].length;
      if (indent !== baseIndent) break;
      if (/\d+\./.test(match[2]) !== ordered) break;

      let itemText = match[3];
      let task = null;
      const taskMatch = itemText.match(/^\[([ xX])\]\s+(.*)$/);
      if (taskMatch) {
        task = taskMatch[1];
        itemText = taskMatch[2];
      }

      let itemHtml = renderInline(itemText);
      if (task !== null) {
        const checked = task.toLowerCase() === "x";
        itemHtml =
          `<input type="checkbox" disabled${checked ? " checked" : ""} aria-label="${escapeHtml(
            t(checked ? "taskDone" : "taskTodo")
          )}">` + itemHtml;
      }

      index += 1;
      let nestedHtml = "";

      while (index < lines.length) {
        const nextLine = lines[index];

        if (!nextLine.trim()) {
          let lookahead = index + 1;
          while (lookahead < lines.length && !lines[lookahead].trim()) {
            lookahead += 1;
          }
          if (lookahead >= lines.length) break;
          const nextIndent = (lines[lookahead].match(/^[ \t]*/) || [""])[0].length;
          if (nextIndent > baseIndent) {
            index = lookahead;
            continue;
          }
          break;
        }

        const indentMatch = nextLine.match(/^[ \t]*/);
        const nextIndent = indentMatch ? indentMatch[0].length : 0;
        const nextListMatch = nextLine.match(LIST_RE);

        if (nextListMatch && nextIndent > baseIndent) {
          const nested = parseList(lines, index);
          nestedHtml += nested.html;
          index = nested.next;
          continue;
        }

        if (!nextListMatch && nextIndent > baseIndent) {
          itemHtml += "<br>" + renderInline(nextLine.trim());
          index += 1;
          continue;
        }

        break;
      }

      html += `<li${task !== null ? ' class="task-item"' : ""}>${itemHtml}${nestedHtml}</li>`;
    }

    html += ordered ? "</ol>" : "</ul>";
    return { html, next: index };
  }

  function collectLinkGroup(lines, start) {
    const items = [];
    let index = start;

    while (index < lines.length) {
      if (!lines[index].trim()) {
        let lookahead = index + 1;
        while (lookahead < lines.length && !lines[lookahead].trim()) lookahead += 1;
        if (
          lookahead < lines.length &&
          (parseProfileLine(lines[lookahead]) || parseMakerWorldLine(lines[lookahead]))
        ) {
          index = lookahead;
          continue;
        }
        break;
      }

      const profileBlock = parseProfileLine(lines[index]);
      if (profileBlock) {
        const card = profileCardHtml(profileBlock.profile, profileBlock.title);
        if (!card) break;
        items.push(card);
        index += 1;
        continue;
      }

      const makerWorldBlock = parseMakerWorldLine(lines[index]);
      if (makerWorldBlock) {
        items.push(makerWorldRowHtml(makerWorldBlock));
        index += 1;
        continue;
      }

      break;
    }

    return { items, next: index };
  }

  function parseBlocks(lines) {
    const out = [];
    let index = 0;
    let paragraph = [];

    const flushParagraph = () => {
      if (!paragraph.length) return;
      out.push(`<p>${renderInline(paragraph.join("\n")).replace(/\n/g, "<br>")}</p>`);
      paragraph = [];
    };

    const isBlockStart = (line, lineIndex) => {
      if (!line.trim()) return true;
      if (/^\s*```/.test(line)) return true;
      if (/^#{1,6}\s+/.test(line)) return true;
      if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) return true;
      if (/^\s*>/.test(line)) return true;
      if (LIST_RE.test(line)) return true;
      if (isTableStart(lines, lineIndex)) return true;
      if (parseVideoLine(line)) return true;
      if (parseProfileLine(line)) return true;
      if (parseMakerWorldLine(line)) return true;
      return false;
    };

    while (index < lines.length) {
      const line = lines[index];

      if (!line.trim()) {
        flushParagraph();
        index += 1;
        continue;
      }

      const fence = line.match(/^\s*```(\S*)\s*$/);
      if (fence) {
        flushParagraph();
        const language = fence[1] || "";
        const codeLines = [];
        index += 1;
        while (index < lines.length && !/^\s*```\s*$/.test(lines[index])) {
          codeLines.push(lines[index]);
          index += 1;
        }
        if (index < lines.length) index += 1;

        out.push(
          `<div class="code-block"><div class="code-head"><span class="code-lang">${escapeHtml(
            language || "text"
          )}</span><button class="code-copy" type="button" aria-label="${escapeHtml(
            t("copyCode")
          )}">${icon("copy")}<span>${escapeHtml(t("copy"))}</span></button></div><pre><code>${escapeHtml(
            codeLines.join("\n")
          )}</code></pre></div>`
        );
        continue;
      }

      const videoBlock = parseVideoLine(line);
      if (videoBlock) {
        flushParagraph();
        out.push(videoCardHtml(videoBlock.video, videoBlock.title));
        index += 1;
        continue;
      }

      const profileBlock = parseProfileLine(line);
      const makerWorldBlock = profileBlock ? null : parseMakerWorldLine(line);
      if (profileBlock || makerWorldBlock) {
        flushParagraph();
        // Consecutive profile cards and MakerWorld rows (with or without blank
        // lines between them) share one grid. Headings, paragraphs, or other
        // blocks end the group.
        const group = collectLinkGroup(lines, index);
        out.push(
          `<div class="profile-links${
            group.items.length === 1 ? " single" : ""
          }" role="group" aria-label="${escapeHtml(t("profileGroup"))}">${group.items.join("")}</div>`
        );
        index = group.next;
        continue;
      }

      const heading = line.match(/^(#{1,6})\s+(.*)$/);
      if (heading) {
        flushParagraph();
        const level = heading[1].length;
        out.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
        index += 1;
        continue;
      }

      if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
        flushParagraph();
        out.push("<hr>");
        index += 1;
        continue;
      }

      if (/^\s*>/.test(line)) {
        flushParagraph();
        const quoteLines = [];
        while (index < lines.length && /^\s*>/.test(lines[index])) {
          quoteLines.push(lines[index].replace(/^\s*>\s?/, ""));
          index += 1;
        }
        out.push(`<blockquote>${parseBlocks(quoteLines)}</blockquote>`);
        continue;
      }

      if (isTableStart(lines, index)) {
        flushParagraph();
        const separatorIndex = tableSeparatorIndex(lines, index);
        const headers = splitTableRow(lines[index]);
        const separators = splitTableRow(lines[separatorIndex]);
        const alignments = headers.map((header, cellIndex) => {
          const separator = separators[cellIndex] || "";
          const left = separator.startsWith(":");
          const right = separator.endsWith(":");
          if (left && right) return "center";
          if (right) return "right";
          if (left) return "left";
          return "";
        });

        const bodyRows = [];
        let cursor = separatorIndex + 1;
        while (cursor < lines.length) {
          if (!lines[cursor].trim()) {
            let lookahead = cursor + 1;
            while (lookahead < lines.length && !lines[lookahead].trim()) lookahead += 1;
            if (lookahead >= lines.length) {
              cursor = lines.length;
              break;
            }
            const nextLine = lines[lookahead];
            const nextIsBlock = /^(#{1,6}\s|>|```|\s*([-*+]|\d+\.)\s)/.test(nextLine);
            if (
              nextLine.includes("|") &&
              !nextIsBlock &&
              tableSeparatorIndex(lines, lookahead) === -1
            ) {
              cursor = lookahead;
              continue;
            }
            break;
          }
          if (!lines[cursor].includes("|")) break;
          bodyRows.push(splitTableRow(lines[cursor]));
          cursor += 1;
        }

        const headHtml = headers
          .map((cell, cellIndex) => {
            const align = alignments[cellIndex];
            const style = align && align !== "left" ? ` style="text-align:${align}"` : "";
            return `<th${style}>${renderInline(cell)}</th>`;
          })
          .join("");
        const bodyHtml = bodyRows
          .map(
            (row) =>
              `<tr>${headers
                .map((header, cellIndex) => {
                  const align = alignments[cellIndex];
                  const style =
                    align && align !== "left" ? ` style="text-align:${align}"` : "";
                  return `<td${style}>${renderInline(row[cellIndex] || "")}</td>`;
                })
                .join("")}</tr>`
          )
          .join("");

        out.push(
          `<div class="table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
        );
        index = cursor;
        continue;
      }

      if (LIST_RE.test(line)) {
        flushParagraph();
        const list = parseList(lines, index);
        out.push(list.html);
        index = list.next;
        continue;
      }

      paragraph.push(line.trim());
      index += 1;
      while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index], index)) {
        paragraph.push(lines[index].trim());
        index += 1;
      }
      flushParagraph();
    }

    flushParagraph();
    return out.join("\n");
  }

  function renderMarkdown(source) {
    const normalized = String(source).replace(/\r\n?/g, "\n").replace(/^\n+|\n+$/g, "");
    if (!normalized.trim()) return "";
    return parseBlocks(normalized.split("\n"));
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const mqMobile = window.matchMedia("(max-width: 960px)");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  let expanded = loadExpandedState();
  let activeSlug = null;
  // 桌面端再次点击“设置”时，用来返回进入设置前的普通页面。
  let lastNonSettingsView = null;
  let language = loadLanguage();
  let themePreference = loadThemePreference();

  function loadLanguage() {
    const saved = storageGet(STORAGE_KEYS.language);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE;
  }

  function loadThemePreference() {
    const saved = storageGet(STORAGE_KEYS.theme);
    return THEME_PREFERENCES.includes(saved) ? saved : "system";
  }

  function loadExpandedState() {
    const raw = storageGet(STORAGE_KEYS.folders);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return new Set(parsed.filter((id) => allFolderIds.includes(id)));
        }
      } catch (error) {
        // use defaults
      }
    }
    return new Set(DEFAULT_EXPANDED);
  }

  function saveExpandedState() {
    storageSet(STORAGE_KEYS.folders, JSON.stringify([...expanded]));
  }

  /* ------------------------------------------------------------------------
     Sidebar tree
     ------------------------------------------------------------------------ */
  function treeNodeHtml(node) {
    if (node.type === "folder") {
      const open = expanded.has(node.id);
      const children = node.children.map((child) => treeNodeHtml(child)).join("");
      return `<div class="tree-node${open ? " open" : ""}" data-folder="${escapeHtml(
        node.id
      )}">
        <button class="tree-row folder-row" type="button" data-folder="${escapeHtml(
          node.id
        )}" aria-expanded="${open}" aria-controls="folder-${escapeHtml(
        node.id
      )}" title="${escapeHtml(node.name)}">
          ${icon("chevron", "chevron")}
          ${icon("folder", "glyph glyph-closed")}
          ${icon("folder-open", "glyph glyph-open")}
          <span class="tree-label">${escapeHtml(node.name)}</span>
        </button>
        <div class="tree-children" id="folder-${escapeHtml(
          node.id
        )}"><div class="children-inner">${
          children || `<span class="tree-empty">${escapeHtml(t("emptyFolder"))}</span>`
        }</div></div>
      </div>`;
    }

    const active = node.slug === activeSlug;
    const label = postTitle(node);
    return `<a class="tree-row post-row${active ? " active" : ""}" href="#/post/${
      node.slug
    }" data-post="${node.slug}" title="${escapeHtml(label)}"${
      active ? ' aria-current="page"' : ""
    }>
      <span class="tree-spacer" aria-hidden="true"></span>
      ${icon("file")}
      <span class="tree-label">${escapeHtml(label)}</span>
    </a>`;
  }

  function updateToggleAllLabel() {
    const hasFolders = allFolderIds.length > 0;
    dom.toggleAll.hidden = !hasFolders;
    if (!hasFolders) return;

    const allOpen = allFolderIds.every((id) => expanded.has(id));
    dom.toggleAll.textContent = t(allOpen ? "collapseAll" : "expandAll");
    dom.toggleAll.setAttribute("aria-label", t(allOpen ? "collapseAllAria" : "expandAllAria"));
  }

  function renderTree() {
    dom.tree.innerHTML = VISIBLE_TREE.map((node) => treeNodeHtml(node)).join("");
    updateToggleAllLabel();
  }

  function setFolderOpenInDom(folderId, open) {
    const node = dom.tree.querySelector(`.tree-node[data-folder="${folderId}"]`);
    if (!node) return;
    node.classList.toggle("open", open);
    const button = node.querySelector(":scope > .folder-row");
    if (button) button.setAttribute("aria-expanded", String(open));
  }

  function toggleFolder(folderId) {
    if (expanded.has(folderId)) expanded.delete(folderId);
    else expanded.add(folderId);
    setFolderOpenInDom(folderId, expanded.has(folderId));
    saveExpandedState();
    updateToggleAllLabel();
  }

  function toggleAllFolders() {
    const allOpen = allFolderIds.every((id) => expanded.has(id));
    expanded = allOpen ? new Set() : new Set(allFolderIds);
    saveExpandedState();
    renderTree();
  }

  /* ------------------------------------------------------------------------
     Sidebar drawer
     ------------------------------------------------------------------------ */
  function applySidebarState() {
    const isMobile = mqMobile.matches;
    if (!isMobile) body.classList.remove("mobile-drawer-open");

    const mobileOpen = isMobile && body.classList.contains("mobile-drawer-open");
    const collapsed = !isMobile && body.classList.contains("sidebar-collapsed");
    const hidden = isMobile ? !mobileOpen : collapsed;

    dom.sidebar.inert = hidden;
    dom.sidebar.setAttribute("aria-hidden", String(hidden));
    dom.mainShell.inert = mobileOpen;
    dom.scrim.tabIndex = mobileOpen ? 0 : -1;

    dom.menuBtn.setAttribute("aria-expanded", String(isMobile ? mobileOpen : !collapsed));
    dom.menuBtn.setAttribute(
      "aria-label",
      isMobile
        ? mobileOpen
          ? t("closeSidebar")
          : t("openSidebar")
        : collapsed
        ? t("expandSidebar")
        : t("collapseSidebar")
    );
  }

  function openMobileDrawer() {
    if (!mqMobile.matches) return;
    body.classList.add("mobile-drawer-open");
    applySidebarState();
    window.setTimeout(() => {
      dom.drawerClose.focus({ preventScroll: true });
    }, 70);
  }

  function closeMobileDrawer(options = {}) {
    if (!body.classList.contains("mobile-drawer-open")) return;
    body.classList.remove("mobile-drawer-open");
    applySidebarState();
    if (options.restoreFocus !== false) {
      dom.menuBtn.focus({ preventScroll: true });
    }
  }

  function toggleDesktopSidebar() {
    const collapsed = !body.classList.contains("sidebar-collapsed");
    body.classList.toggle("sidebar-collapsed", collapsed);
    storageSet(STORAGE_KEYS.collapsed, collapsed ? "1" : "0");
    applySidebarState();
  }

  /* ------------------------------------------------------------------------
     Article view & routing
     ------------------------------------------------------------------------ */
  function isSettingsRoute() {
    return /^#\/settings\/?$/i.test(location.hash);
  }

  function animateArticle() {
    // 重新触发一次很轻的进入动画。
    dom.article.classList.remove("enter");
    void dom.article.offsetWidth;
    dom.article.classList.add("enter");
  }

  function selectMenuHtml({ name, labelId, options, selectedValue }) {
    const selected = options.find((option) => option.value === selectedValue) || options[0];
    const triggerId = `settings-${name}-trigger`;
    const valueId = `settings-${name}-value`;
    const menuId = `settings-${name}-menu`;
    const optionsHtml = options
      .map((option) => {
        const isSelected = option.value === selectedValue;
        return `<button class="md-select-option" type="button" role="option" tabindex="-1" data-value="${escapeHtml(
          option.value
        )}" aria-selected="${isSelected}">
          <span class="md-select-option-copy">
            <span class="md-select-option-title">${escapeHtml(option.title)}</span>
            <span class="md-select-option-meta">${escapeHtml(option.meta)}</span>
          </span>
          <span class="md-select-option-check" aria-hidden="true">${icon("check")}</span>
        </button>`;
      })
      .join("");

    return `<div class="md-select" data-select="${escapeHtml(name)}">
      <button class="md-select-trigger" id="${triggerId}" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="${menuId}" aria-labelledby="${labelId} ${valueId}">
        <span class="md-select-leading" aria-hidden="true">${icon(selected.iconName)}</span>
        <span class="md-select-value" id="${valueId}">${escapeHtml(selected.title)}</span>
        <span class="md-select-arrow" aria-hidden="true">${icon("arrow-drop-down")}</span>
      </button>
      <div class="md-select-menu" id="${menuId}" role="listbox" aria-labelledby="${labelId}" hidden>
        ${optionsHtml}
      </div>
    </div>`;
  }

  function settingsHtml() {
    const themeOptions = [
      { value: "light", iconName: "sun", title: t("themeLight"), meta: t("themeLightMeta") },
      { value: "dark", iconName: "moon", title: t("themeDark"), meta: t("themeDarkMeta") },
      { value: "system", iconName: "system", title: t("themeSystem"), meta: t("themeSystemMeta") },
    ];
    const languageOptions = [
      { value: "zh-CN", iconName: "globe", title: t("languageZh"), meta: t("languageZhMeta") },
      { value: "en", iconName: "globe", title: t("languageEn"), meta: t("languageEnMeta") },
    ];

    return `<div class="settings-inner">
      <header class="settings-header">
        <p class="settings-eyebrow">${escapeHtml(t("settingsEyebrow"))}</p>
        <h1 class="settings-title">${escapeHtml(t("settingsTitle"))}</h1>
        <p class="settings-lead">${escapeHtml(t("settingsLead"))}</p>
      </header>

      <section class="settings-section" aria-labelledby="settings-appearance-title">
        <div class="settings-section-head">
          <span class="settings-section-icon" aria-hidden="true">${icon("palette")}</span>
          <div class="settings-section-copy">
            <h2 id="settings-appearance-title">${escapeHtml(t("appearance"))}</h2>
            <p>${escapeHtml(t("appearanceDesc"))}</p>
          </div>
        </div>
        ${selectMenuHtml({
          name: "theme",
          labelId: "settings-appearance-title",
          options: themeOptions,
          selectedValue: themePreference,
        })}
      </section>

      <section class="settings-section" aria-labelledby="settings-language-title">
        <div class="settings-section-head">
          <span class="settings-section-icon" aria-hidden="true">${icon("globe")}</span>
          <div class="settings-section-copy">
            <h2 id="settings-language-title">${escapeHtml(t("language"))}</h2>
            <p>${escapeHtml(t("languageDesc"))}</p>
          </div>
        </div>
        ${selectMenuHtml({
          name: "language",
          labelId: "settings-language-title",
          options: languageOptions,
          selectedValue: language,
        })}
      </section>

      <p class="settings-footnote">${escapeHtml(t("settingsFootnote"))}</p>
    </div>`;
  }

  function showSettings(options = {}) {
    activeSlug = null;
    renderTree();
    dom.settingsLink.setAttribute("aria-current", "page");
    dom.topCrumb.innerHTML =
      `<span class="crumb-root">${escapeHtml(t("siteName"))}</span>` +
      `<span class="crumb-sep">/</span>${escapeHtml(t("settingsTitle"))}`;
    document.title = `${t("settingsTitle")} · ${t("siteFullName")}`;

    dom.article.className = "article settings-view";
    dom.article.innerHTML = settingsHtml();
    if (options.animate !== false) animateArticle();
  }

  function showEmpty() {
    activeSlug = null;
    dom.settingsLink.removeAttribute("aria-current");
    renderTree();
    dom.article.className = "article empty";
    dom.article.innerHTML = `<div class="empty-state">
      <div class="empty-inner">
        <p class="empty-title">${escapeHtml(t("emptyTitle"))}</p>
        <p class="empty-text">${escapeHtml(t("emptyText"))}</p>
      </div>
    </div>`;
    dom.topCrumb.innerHTML = "";
    document.title = t("siteFullName");
  }

  function showMissingContent(post) {
    dom.article.className = "article empty";
    dom.article.innerHTML = `<div class="empty-state">
      <div class="empty-inner">
        <p class="empty-title">${escapeHtml(t("missingTitle"))}</p>
        <p class="empty-text">${escapeHtml(
          t("missingContent", { name: postTitle(post) })
        )}</p>
      </div>
    </div>`;
  }

  function showPost(slug) {
    const post = postsBySlug.get(slug);
    if (!post) {
      showEmpty();
      return;
    }

    activeSlug = slug;
    dom.settingsLink.removeAttribute("aria-current");

    let changed = false;
    for (const folderId of postParentFolders.get(slug) || []) {
      if (!expanded.has(folderId)) {
        expanded.add(folderId);
        changed = true;
      }
    }
    if (changed) saveExpandedState();

    renderTree();

    const folderNames = (postPath.get(slug) || []).slice(1);
    dom.topCrumb.innerHTML =
      `<span class="crumb-root">${escapeHtml(t("siteName"))}</span>` +
      folderNames
        .map((name) => `<span class="crumb-sep">/</span>${escapeHtml(name)}`)
        .join("");
    document.title = `${postTitle(post)} · ${t("siteFullName")}`;

    const markdown = readEmbeddedMarkdown(slug);
    if (markdown === null) {
      showMissingContent(post);
      return;
    }

    dom.article.className = "article";
    dom.article.innerHTML = `<div class="md">${renderMarkdown(markdown)}</div>`;
    hydrateVideoCards(dom.article);
    animateArticle();
  }

  function replaceHash(hash) {
    try {
      history.replaceState(null, "", hash);
    } catch (error) {
      // file:// 等不透明来源下 history 可能受限，忽略即可。
    }
  }

  function routeFromHash() {
    if (document.body.classList.contains("mobile-drawer-open")) {
      closeMobileDrawer({ restoreFocus: false });
    }

    if (isSettingsRoute()) {
      showSettings();
      window.scrollTo(0, 0);
      return;
    }

    const match = location.hash.match(/^#\/post\/([a-z0-9-]+)\/?$/i);
    let slug = match && postsBySlug.has(match[1]) ? match[1] : null;
    if (!slug && postOrder.length) slug = postOrder[0];

    if (slug) {
      showPost(slug);
      const expected = `#/post/${slug}`;
      if (location.hash !== expected) replaceHash(expected);
    } else {
      showEmpty();
      if (location.hash) replaceHash(location.pathname + location.search);
    }

    window.scrollTo(0, 0);
    lastNonSettingsView = { hash: location.hash };
  }

  function returnToPreviousView() {
    if (lastNonSettingsView) {
      history.back();
      return;
    }

    if (postOrder.length) {
      replaceHash(`#/post/${postOrder[0]}`);
      routeFromHash();
    }
  }

  function navigateTo(slug) {
    if (!postsBySlug.has(slug)) return;
    const target = `#/post/${slug}`;
    if (location.hash === target) routeFromHash();
    else location.hash = target;
  }

  /* ------------------------------------------------------------------------
     Code copy
     ------------------------------------------------------------------------ */
  async function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // fall back to legacy copy
      }
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-1000px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  async function handleCopyCode(button) {
    const block = button.closest(".code-block");
    const code = block ? block.querySelector("pre code") : null;
    if (!code) return;

    window.clearTimeout(Number(button.dataset.timer || 0));
    const copied = await writeClipboard(code.textContent);

    if (copied) {
      button.classList.add("copied");
      button.innerHTML = `${icon("check")}<span>${escapeHtml(t("copied"))}</span>`;
      button.dataset.timer = String(
        window.setTimeout(() => {
          button.classList.remove("copied");
          button.innerHTML = `${icon("copy")}<span>${escapeHtml(t("copy"))}</span>`;
        }, 1700)
      );
    } else {
      const label = button.querySelector("span");
      if (label) label.textContent = t("copyFailed");
      button.dataset.timer = String(
        window.setTimeout(() => {
          if (label) label.textContent = t("copy");
        }, 1700)
      );
    }
  }

  /* ------------------------------------------------------------------------
     Appearance, language & events
     ------------------------------------------------------------------------ */
  function applyTheme() {
    const dark =
      themePreference === "dark" || (themePreference === "system" && systemTheme.matches);
    htmlEl.dataset.theme = dark ? "dark" : "light";
    if (dom.themeColorMeta) {
      dom.themeColorMeta.setAttribute("content", dark ? "#141112" : "#fcf8f4");
    }
  }

  function handleSystemThemeChange() {
    if (themePreference === "system") applyTheme();
  }

  function setThemePreference(next) {
    if (!THEME_PREFERENCES.includes(next)) return;
    themePreference = next;
    storageSet(STORAGE_KEYS.theme, next);
    applyTheme();
  }

  function applyStaticLanguage() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });
  }

  function refreshViewForLanguage() {
    if (isSettingsRoute()) {
      showSettings({ animate: false });
    } else if (activeSlug && postsBySlug.has(activeSlug)) {
      showPost(activeSlug);
    } else if (postOrder.length) {
      showPost(postOrder[0]);
    } else {
      showEmpty();
    }
  }

  function focusSelectTrigger(name) {
    const trigger = dom.article.querySelector(
      `.md-select[data-select="${name}"] .md-select-trigger`
    );
    if (trigger) trigger.focus({ preventScroll: true });
  }

  function closeSelectMenu(select, options = {}) {
    if (!select) return;
    const trigger = select.querySelector(".md-select-trigger");
    const menu = select.querySelector(".md-select-menu");
    if (!trigger || !menu) return;

    select.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    menu.hidden = true;
    if (options.restoreFocus) trigger.focus({ preventScroll: true });
  }

  function closeAllSelectMenus() {
    dom.article.querySelectorAll(".md-select.is-open").forEach((select) => closeSelectMenu(select));
  }

  function openSelectMenu(select) {
    if (!select) return;
    closeAllSelectMenus();

    const trigger = select.querySelector(".md-select-trigger");
    const menu = select.querySelector(".md-select-menu");
    if (!trigger || !menu) return;

    select.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;

    const selected =
      menu.querySelector('.md-select-option[aria-selected="true"]') ||
      menu.querySelector(".md-select-option");
    if (selected) selected.focus();
  }

  function chooseSelectOption(option) {
    const select = option.closest(".md-select");
    if (!select) return;
    const name = select.dataset.select;
    const value = option.dataset.value;
    if (!name || value === undefined) return;

    closeSelectMenu(select);

    if (name === "theme") {
      if (value === themePreference) {
        focusSelectTrigger("theme");
        return;
      }
      setThemePreference(value);
      showSettings({ animate: false });
      focusSelectTrigger("theme");
    } else if (name === "language") {
      if (value === language) {
        focusSelectTrigger("language");
        return;
      }
      setLanguage(value);
    }
  }

  function handleSelectTriggerKeydown(event, trigger) {
    const select = trigger.closest(".md-select");
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openSelectMenu(select);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (select.classList.contains("is-open")) closeSelectMenu(select);
      else openSelectMenu(select);
    }
  }

  function handleSelectOptionKeydown(event, option) {
    const select = option.closest(".md-select");
    const menu = option.closest(".md-select-menu");
    if (!select || !menu) return;

    const options = Array.from(menu.querySelectorAll(".md-select-option"));
    const currentIndex = options.indexOf(option);
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % options.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeSelectMenu(select, { restoreFocus: true });
      return;
    } else if (event.key === "Tab") {
      window.setTimeout(() => closeSelectMenu(select), 0);
      return;
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      option.click();
      return;
    } else {
      return;
    }

    event.preventDefault();
    options[nextIndex].focus();
  }

  function setLanguage(next) {
    if (!SUPPORTED_LANGUAGES.includes(next) || next === language) return;
    language = next;
    storageSet(STORAGE_KEYS.language, next);
    htmlEl.lang = next;
    applyStaticLanguage();
    refreshViewForLanguage();
    applySidebarState();

    if (isSettingsRoute()) focusSelectTrigger("language");
  }

  function bindEvents() {
    window.addEventListener("hashchange", routeFromHash);

    if (mqMobile.addEventListener) mqMobile.addEventListener("change", applySidebarState);
    else if (mqMobile.addListener) mqMobile.addListener(applySidebarState);

    if (systemTheme.addEventListener) {
      systemTheme.addEventListener("change", handleSystemThemeChange);
    } else if (systemTheme.addListener) {
      systemTheme.addListener(handleSystemThemeChange);
    }

    const skipLink = document.querySelector(".skip-link");
    if (skipLink) {
      skipLink.addEventListener("click", (event) => {
        event.preventDefault();
        dom.main.focus({ preventScroll: true });
        dom.main.scrollIntoView({ block: "start" });
      });
    }

    dom.menuBtn.addEventListener("click", () => {
      if (mqMobile.matches) {
        if (body.classList.contains("mobile-drawer-open")) closeMobileDrawer();
        else openMobileDrawer();
      } else {
        toggleDesktopSidebar();
      }
    });

    dom.drawerClose.addEventListener("click", () => closeMobileDrawer());
    dom.scrim.addEventListener("click", () => closeMobileDrawer());
    dom.toggleAll.addEventListener("click", toggleAllFolders);

    dom.settingsLink.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      if (mqMobile.matches) {
        closeMobileDrawer({ restoreFocus: false });
        return;
      }

      if (isSettingsRoute()) {
        event.preventDefault();
        returnToPreviousView();
      }
    });

    dom.tree.addEventListener("click", (event) => {
      const folderRow = event.target.closest(".folder-row");
      if (folderRow) {
        const folderId = folderRow.dataset.folder;
        if (folderId) toggleFolder(folderId);
        return;
      }

      const postLink = event.target.closest("[data-post]");
      if (postLink) {
        event.preventDefault();
        if (mqMobile.matches) closeMobileDrawer({ restoreFocus: false });
        navigateTo(postLink.dataset.post);
      }
    });

    dom.article.addEventListener("click", (event) => {
      const videoCover = event.target.closest(".video-cover");
      if (videoCover) {
        playVideoCard(videoCover.closest(".video-card"));
        return;
      }

      const copyButton = event.target.closest(".code-copy");
      if (copyButton) {
        handleCopyCode(copyButton);
        return;
      }

      const selectTrigger = event.target.closest(".md-select-trigger");
      if (selectTrigger) {
        const select = selectTrigger.closest(".md-select");
        if (select.classList.contains("is-open")) closeSelectMenu(select);
        else openSelectMenu(select);
        return;
      }

      const selectOption = event.target.closest(".md-select-option");
      if (selectOption) chooseSelectOption(selectOption);
    });

    dom.article.addEventListener("keydown", (event) => {
      const selectTrigger = event.target.closest(".md-select-trigger");
      if (selectTrigger) {
        handleSelectTriggerKeydown(event, selectTrigger);
        return;
      }

      const selectOption = event.target.closest(".md-select-option");
      if (selectOption) handleSelectOptionKeydown(event, selectOption);
    });

    dom.article.addEventListener("focusout", (event) => {
      const select = event.target.closest && event.target.closest(".md-select");
      if (!select) return;
      window.setTimeout(() => {
        if (select.isConnected && !select.contains(document.activeElement)) {
          closeSelectMenu(select);
        }
      }, 0);
    });

    document.addEventListener("pointerdown", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest(".md-select")) return;
      closeAllSelectMenus();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && body.classList.contains("mobile-drawer-open")) {
        closeMobileDrawer();
      }
    });
  }

  function init() {
    if (storageGet(STORAGE_KEYS.collapsed) === "1") {
      body.classList.add("sidebar-collapsed");
    }

    htmlEl.lang = language;
    applyTheme();
    applyStaticLanguage();
    applySidebarState();
    bindEvents();
    renderTree();
    routeFromHash();
  }

  init();
})();
