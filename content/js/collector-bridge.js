const HC_COLLECT_CURRENT_ACTION = "haocai_collect_current";
window.__haocaiCollectorBridgeVersion = "2026.04.08.2";

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.action !== HC_COLLECT_CURRENT_ACTION) {
    return false;
  }

  collectCurrentImportPreview()
    .then((data) => {
      sendResponse({
        success: true,
        data,
      });
    })
    .catch((error) => {
      sendResponse({
        success: false,
        error: error?.message || "解析失败，请稍后重试。",
      });
    });

  return true;
});

async function collectCurrentImportPreview() {
  const hostname = location.hostname;

  if (/(^|\.)douyin\.com$/u.test(hostname)) {
    return collectDouyinImportPreview();
  }

  if (/(^|\.)xiaohongshu\.com$/u.test(hostname)) {
    return collectRednoteImportPreview();
  }

  if (/(^|\.)jianying\.com$/u.test(hostname)) {
    return collectJimengImportPreview();
  }

  throw new Error("当前页面暂不支持解析。");
}

async function collectDouyinImportPreview() {
  if (typeof extractCurrentWork !== "function") {
    throw new Error("抖音页面解析器未就绪，请刷新页面后重试。");
  }

  const work = await extractCurrentWork();
  const mediaUrls = dedupeUrls(work.mediaUrls || []);
  const videos = mediaUrls.filter(isVideoUrl);
  const images = mediaUrls.filter((url) => !isVideoUrl(url));

  if (!mediaUrls.length) {
    throw new Error("当前抖音页面没有识别到可导入的图片或视频。");
  }

  return buildPreviewPayload({
    platform: "抖音",
    platformKey: "douyin",
    author: work.author || "",
    noteType: work.noteType || (videos.length ? "视频" : "图文"),
    title: work.title || "抖音作品",
    content: work.description || work.title || "",
    tags: work.tags || [],
    publishedAt: work.publishedAt || "",
    stats: work.stats || {},
    url: work.url || location.href,
    mediaUrls,
    images,
    videos,
    metadata: {
      title: work.title || "抖音作品",
      description: work.description || work.title || "",
      tags: Array.isArray(work.tagsForEagle) ? work.tagsForEagle : work.tags || [],
      url: work.url || location.href,
      website: work.url || location.href,
    },
    importMode:
      typeof state !== "undefined" && state?.eagleCreateFolder ? "folder" : "direct",
  });
}

async function collectRednoteImportPreview() {
  if (typeof getMediaUrls !== "function" || typeof getNoteContent !== "function") {
    throw new Error("小红书页面解析器未就绪，请刷新页面后重试。");
  }

  const mediaUrls = dedupeUrls(await getMediaUrls());
  if (!mediaUrls.length) {
    throw new Error("当前小红书页面没有识别到可导入的图片或视频。");
  }

  const note = getNoteContent() || {};
  const fields = note.fields || {};
  const titleNode = document.querySelector(".title, .note-content .title, #detail-title");
  const authorNode = document.querySelector(
    ".author-wrapper .username, .name-detail, .user-name",
  );
  const descriptionNode = document.querySelector(".desc, .note-content .desc, #detail-desc");
  const author = firstText(fields["作者"], safeText(authorNode), "");
  const titleText = firstText(extractFieldText(fields["标题"]), safeText(titleNode), "小红书笔记");
  const description = firstText(
    safeText(descriptionNode),
    fields["笔记内容"],
    fields["标签"],
    "",
  );
  const eagleTitle = author ? `${titleText}-${author}` : titleText;
  const tags = extractHashtags(description);

  if (typeof eagleAuthorTag !== "undefined" && eagleAuthorTag && author) {
    tags.push(`@${author}`);
  }

  const noteType = firstText(
    fields["内容类型"],
    mediaUrls.some(isVideoUrl) ? "视频" : "图文",
  );
  const videos = mediaUrls.filter(isVideoUrl);
  const images = mediaUrls.filter((url) => !isVideoUrl(url));

  return buildPreviewPayload({
    platform: "小红书",
    platformKey: "rednote",
    author,
    noteType,
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: fields["发布时间"] || "",
    stats: {
      diggCount: fields["点赞数（数字）"] || fields["点赞数"] || 0,
      commentCount: fields["评论数（数字）"] || fields["评论数"] || 0,
      collectCount: fields["收藏数（数字）"] || fields["收藏数"] || 0,
      shareCount: fields["分享数（数字）"] || fields["分享数"] || 0,
    },
    url: location.href,
    mediaUrls,
    images,
    videos,
    metadata: {
      title: eagleTitle,
      description,
      tags,
      url: location.href,
      website: location.href,
    },
    importMode:
      typeof eagleCreateFolder !== "undefined" && eagleCreateFolder ? "folder" : "direct",
  });
}

async function collectJimengImportPreview() {
  if (typeof isJimengWorkDetail === "function" && isJimengWorkDetail()) {
    return collectJimengWorkDetailPreview();
  }

  if (typeof isJimengGenerate === "function" && isJimengGenerate()) {
    return collectJimengGeneratePreview();
  }

  throw new Error("请先打开即梦作品详情页或生成结果弹窗后再解析。");
}

async function collectJimengWorkDetailPreview() {
  if (typeof getMediaUrlsJimeng !== "function") {
    throw new Error("即梦详情页解析器未就绪，请刷新页面后重试。");
  }

  const mediaUrls = dedupeUrls(await getMediaUrlsJimeng());
  if (!mediaUrls.length) {
    throw new Error("当前即梦详情页没有识别到可导入的图片或视频。");
  }

  const authorName = extractJimengAuthorName(document);
  const author = buildJimengAuthorLabel(authorName);
  const description = extractJimengPromptDescription(document);
  const tags = ["即梦 AI"];

  if (typeof eagleAuthorTag !== "undefined" && eagleAuthorTag && authorName) {
    tags.push(`@${authorName}`);
  }

  const eagleTitle = author || "即梦AI作品";
  const videos = mediaUrls.filter(isVideoUrl);
  const images = mediaUrls.filter((url) => !isVideoUrl(url));

  return buildPreviewPayload({
    platform: "即梦AI",
    platformKey: "jimeng",
    author,
    noteType: videos.length ? "视频" : "图文",
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: "",
    stats: {},
    url: location.href,
    mediaUrls,
    images,
    videos,
    metadata: {
      title: eagleTitle,
      description,
      tags,
      url: location.href,
      website: location.href,
    },
    importMode:
      typeof eagleCreateFolder !== "undefined" && eagleCreateFolder ? "folder" : "direct",
  });
}

async function collectJimengGeneratePreview() {
  if (
    typeof getMediaUrlsJimengGenerate !== "function" ||
    typeof getJimengGeneratePromptContent !== "function"
  ) {
    throw new Error("即梦生成页解析器未就绪，请刷新页面后重试。");
  }

  const container =
    document.querySelector(".modal-wrapper-zNMW06 .main-container-TZJQnZ") ||
    document.querySelector(".modal-wrapper-zNMW06 .main-container-vOi5kQ") ||
    document.querySelector(".main-container-TZJQnZ") ||
    document.querySelector(".main-container-vOi5kQ");

  if (!container) {
    throw new Error("请先打开即梦生成结果弹窗后再解析。");
  }

  const mediaUrls = dedupeUrls(await getMediaUrlsJimengGenerate(container));
  if (!mediaUrls.length) {
    throw new Error("当前即梦生成结果没有识别到可导入的图片或视频。");
  }

  const authorName = extractJimengAuthorName(document);
  const author = buildJimengAuthorLabel(authorName);
  const description =
    firstText(
      extractJimengPromptDescription(container),
      getJimengGeneratePromptContent(container),
      "",
    );
  const tags = ["即梦 AI"];
  if (typeof eagleAuthorTag !== "undefined" && eagleAuthorTag && authorName) {
    tags.push(`@${authorName}`);
  }
  const eagleTitle = author || `即梦AI-${new Date().toLocaleString("zh-CN")}`;
  const videos = mediaUrls.filter(isVideoUrl);
  const images = mediaUrls.filter((url) => !isVideoUrl(url));

  return buildPreviewPayload({
    platform: "即梦AI",
    platformKey: "jimeng",
    author,
    noteType: videos.length ? "视频" : "图文",
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: "",
    stats: {},
    url: location.href,
    mediaUrls,
    images,
    videos,
    metadata: {
      title: eagleTitle,
      description,
      tags,
      url: location.href,
      website: location.href,
    },
    importMode:
      typeof eagleCreateFolder !== "undefined" && eagleCreateFolder ? "folder" : "direct",
  });
}

function buildPreviewPayload(input) {
  return {
    platform: input.platform,
    platformKey: input.platformKey,
    author: input.author || "",
    noteType: input.noteType || "",
    title: input.title || "",
    content: input.content || "",
    tags: dedupeValues((input.tags || []).filter(Boolean)),
    publishedAt: input.publishedAt || "",
    stats: input.stats || {},
    url: input.url || location.href,
    mediaUrls: dedupeUrls(input.mediaUrls || []),
    images: dedupeUrls(input.images || []),
    videos: dedupeUrls(input.videos || []),
    metadata: {
      title: input.metadata?.title || input.title || "",
      description: input.metadata?.description || input.content || "",
      tags: dedupeValues((input.metadata?.tags || input.tags || []).filter(Boolean)),
      url: input.metadata?.url || input.url || location.href,
      website: input.metadata?.website || input.url || location.href,
    },
    importMode: input.importMode || "direct",
  };
}

function extractFieldText(value) {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "object") {
    return firstText(value.text, value.link, "");
  }

  return "";
}

function extractJimengAuthorName(root = document) {
  const followNodes = Array.from(
    root.querySelectorAll("button, a, div, span"),
  ).filter((node) => /^(?:\+?关注|已关注)$/u.test(safeText(node)));

  for (const followNode of followNodes) {
    const scopes = [followNode.parentElement, followNode.parentElement?.parentElement].filter(Boolean);
    for (const scope of scopes) {
      const candidate = pickJimengAuthorFromScope(scope, followNode);
      if (candidate) {
        return candidate;
      }
    }
  }

  const headerCandidates = Array.from(root.querySelectorAll("button, a, div, span"))
    .map((node) => ({
      node,
      text: safeText(node),
      rect: typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect() : null,
    }))
    .filter(({ text, rect }) => isLikelyJimengAuthorText(text))
    .filter(({ rect }) => !rect || rect.top < 180)
    .sort((left, right) => {
      const leftScore = (left.rect?.top || 0) * 10000 + (window.innerWidth - (left.rect?.left || 0));
      const rightScore = (right.rect?.top || 0) * 10000 + (window.innerWidth - (right.rect?.left || 0));
      return leftScore - rightScore;
    });

  return headerCandidates[0]?.text || "";
}

function pickJimengAuthorFromScope(scope, followNode) {
  return Array.from(scope.querySelectorAll("button, a, div, span"))
    .map((node) => ({
      node,
      text: safeText(node),
    }))
    .filter(({ node, text }) => node !== followNode && isLikelyJimengAuthorText(text))
    .sort((left, right) => left.text.length - right.text.length)[0]?.text || "";
}

function isLikelyJimengAuthorText(text) {
  const value = String(text || "").trim();
  if (!value || value.length < 2 || value.length > 24) {
    return false;
  }

  if (/\n/u.test(value) || /^[\d\s|:/.-]+$/u.test(value)) {
    return false;
  }

  if (/[“”"‘’]/u.test(value) || value.length > 18 && /[,，。；;：:、]/u.test(value)) {
    return false;
  }

  return ![
    "图片提示词",
    "视频提示词",
    "提示词",
    "内容由 AI 生成",
    "做同款",
    "用作参考图",
    "更多",
    "关注",
    "已关注",
    "+关注",
    "展开",
  ].some((keyword) => value.includes(keyword));
}

function buildJimengAuthorLabel(authorName) {
  const clean = String(authorName || "").trim();
  return clean ? `即梦AI-${clean}` : "即梦AI";
}

function extractJimengPromptDescription(root = document) {
  const explicit = extractJimengPromptSection(root);
  if (explicit) {
    return explicit;
  }

  return [
    safeText(root.querySelector(".prompt-value-container-HNplhY")),
    safeText(root.querySelector(".labels-oyIb66")),
  ]
    .filter(Boolean)
    .join("\n");
}

function extractJimengPromptSection(root) {
  const sectionLabels = ["图片提示词", "视频提示词", "提示词"];
  const heading = Array.from(root.querySelectorAll("div, span, p, h1, h2, h3, h4"))
    .find((node) => sectionLabels.includes(safeText(node)));

  if (!heading) {
    return "";
  }

  const headingText = safeText(heading);
  let scope = heading.parentElement;
  for (let depth = 0; depth < 5 && scope; depth += 1, scope = scope.parentElement) {
    const extracted = extractJimengPromptLines(scope, headingText);
    if (extracted) {
      return extracted;
    }
  }

  return "";
}

function extractJimengPromptLines(scope, headingText) {
  const lines = String(scope?.innerText || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.includes(headingText)) {
    return "";
  }

  const promptLines = [];
  const startIndex = lines.indexOf(headingText);
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const line = lines[index];
    if (/^(做同款|用作参考图|更多|关注|\+关注|已关注)$/u.test(line)) {
      break;
    }
    if (/^(图片|视频)\s+\d+:\d+/u.test(line) || /^\d+:\d+\s*\|/u.test(line)) {
      continue;
    }
    promptLines.push(line);
  }

  return promptLines.join("\n").trim();
}

function safeText(node) {
  return node?.textContent?.trim() || node?.innerText?.trim() || "";
}

function extractHashtags(text) {
  return dedupeValues(
    (String(text || "").match(/#([^\s#]+)/gu) || [])
      .map((tag) => tag.replace(/^#/, "").trim())
      .filter(Boolean),
  );
}

function firstText(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return "";
}

function dedupeValues(values) {
  return Array.from(new Set(values));
}

function dedupeUrls(urls) {
  return dedupeValues(
    urls
      .map((url) => normalizeUrl(url))
      .filter((url) => /^https?:\/\//iu.test(url)),
  );
}

function normalizeUrl(url) {
  return String(url || "").trim().replace(/&amp;/gu, "&");
}

function isVideoUrl(url) {
  const target = String(url || "").toLowerCase();
  return (
    /\.(mp4|mov|m4v)(?:$|\?)/iu.test(target) ||
    /mime_type=video/iu.test(target) ||
    /douyinvod\.com/iu.test(target)
  );
}
