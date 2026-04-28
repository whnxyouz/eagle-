const STORAGE_DEFAULTS = {
  showLocalBtn: true,
  showEagleBtn: false,
  showFeishuBtn: false,
  eagleFolders: [],
  eagleAuthorTag: false,
  eagleCreateFolder: false,
  feishuLinks: [],
  feishuDefaultLink: "",
  feishuLink: "",
  feishuAppId: "",
  feishuAppSecret: "",
  feishuSyncMedia: false,
};

const ENABLE_PAGE_TOOLBAR = false;

const UI_IDS = {
  toolbar: "hc-dy-toolbar",
  modal: "hc-dy-modal",
  modalMessage: "hc-dy-modal-message",
};

const FEISHU_FIELDS = [
  { field_name: "作品链接", type: 15, expectedUiType: "Url" },
  { field_name: "作品标题", type: 1, expectedUiType: "Text" },
  { field_name: "作者", type: 1, expectedUiType: "Text" },
  { field_name: "内容类型", type: 1, expectedUiType: "Text" },
  { field_name: "文案", type: 1, expectedUiType: "Text" },
  { field_name: "标签", type: 1, expectedUiType: "Text" },
  { field_name: "图片|视频", type: 17, expectedUiType: "Attachment" },
  {
    field_name: "点赞数",
    type: 2,
    expectedUiType: "Number",
    property: { formatter: "0" },
  },
  {
    field_name: "评论数",
    type: 2,
    expectedUiType: "Number",
    property: { formatter: "0" },
  },
  {
    field_name: "收藏数",
    type: 2,
    expectedUiType: "Number",
    property: { formatter: "0" },
  },
  {
    field_name: "分享数",
    type: 2,
    expectedUiType: "Number",
    property: { formatter: "0" },
  },
  { field_name: "发布时间", type: 1, expectedUiType: "Text" },
];

const state = {
  ...STORAGE_DEFAULTS,
  lastUrl: location.href,
};

let tokenData = null;
let locationPollTimer = null;

bootstrap();

function bootstrap() {
  loadSettings(() => {
    removeToolbar();
    closeAllDropdowns();
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") {
      return;
    }

    if (changes.feishuAppId || changes.feishuAppSecret || changes.feishuLinks) {
      tokenData = null;
    }

    loadSettings(() => {
      removeToolbar();
      closeAllDropdowns();
    });
  });
}

function loadSettings(callback = renderToolbar) {
  chrome.storage.local.get(STORAGE_DEFAULTS, (stored) => {
    applySettings(stored);
    callback();
  });
}

function applySettings(stored) {
  const merged = { ...STORAGE_DEFAULTS, ...stored };

  state.showLocalBtn = Boolean(merged.showLocalBtn);
  state.showEagleBtn = Boolean(merged.showEagleBtn);
  state.showFeishuBtn = Boolean(merged.showFeishuBtn);
  state.eagleFolders = Array.isArray(merged.eagleFolders)
    ? merged.eagleFolders.filter(Boolean)
    : [];
  state.eagleAuthorTag = Boolean(merged.eagleAuthorTag);
  state.eagleCreateFolder = Boolean(merged.eagleCreateFolder);
  state.feishuAppId = (merged.feishuAppId || "").trim();
  state.feishuAppSecret = (merged.feishuAppSecret || "").trim();
  state.feishuDefaultLink = (merged.feishuDefaultLink || "").trim();
  state.feishuSyncMedia = Boolean(merged.feishuSyncMedia);
  state.feishuLinks = normalizeFeishuLinks(
    merged.feishuLinks,
    merged.feishuDefaultLink,
    merged.feishuLink,
  );
  state.lastUrl = location.href;
}

function normalizeFeishuLinks(links, defaultLink, legacyLink) {
  let normalized = Array.isArray(links)
    ? links
        .filter((item) => item && item.link)
        .map((item) => ({
          name: (item.name || "未命名表格").trim() || "未命名表格",
          link: (item.link || "").trim(),
          selected: Boolean(item.selected),
        }))
    : [];

  if (!normalized.length && legacyLink) {
    normalized = [
      {
        name: "默认表格",
        link: legacyLink.trim(),
        selected: true,
      },
    ];
  }

  if (!normalized.length) {
    return [];
  }

  if (!normalized.some((item) => item.selected)) {
    const matched = defaultLink
      ? normalized.find((item) => item.link === defaultLink.trim())
      : null;
    (matched || normalized[0]).selected = true;
  }

  return normalized;
}

function setupObservers() {
  const syncToolbar = debounce(() => {
    const urlChanged = state.lastUrl !== location.href;
    const hasToolbar = Boolean(document.getElementById(UI_IDS.toolbar));
    const shouldShow = shouldShowToolbar();

    if (urlChanged) {
      state.lastUrl = location.href;
      renderToolbar();
      return;
    }

    if (shouldShow !== hasToolbar) {
      renderToolbar();
    }
  }, 250);

  const observer = new MutationObserver((mutations) => {
    const shouldIgnore = mutations.every((mutation) => isManagedNode(mutation.target));
    if (!shouldIgnore) {
      syncToolbar();
    }
  });
  observer.observe(document.documentElement || document.body, {
    childList: true,
    subtree: true,
  });

  if (!locationPollTimer) {
    locationPollTimer = window.setInterval(() => {
      if (state.lastUrl !== location.href) {
        state.lastUrl = location.href;
        renderToolbar();
      }
    }, 1000);
  }

  window.setTimeout(renderToolbar, 800);
  window.setTimeout(renderToolbar, 2200);
}

function renderToolbar() {
  ensureModal();

  const existing = document.getElementById(UI_IDS.toolbar);
  if (!shouldShowToolbar()) {
    existing?.remove();
    closeAllDropdowns();
    return;
  }

  if (!document.body) {
    return;
  }

  const toolbar = existing || document.createElement("div");
  toolbar.id = UI_IDS.toolbar;
  toolbar.className = "hc-dy-toolbar";
  toolbar.textContent = "";

  if (state.showLocalBtn) {
    toolbar.appendChild(
      createActionGroup({
        label: "下载",
        icon: chrome.runtime.getURL("icons/download_white.png"),
        primary: true,
        onTrigger: (event, _value, button) =>
          handleDownloadAction(event, button, "local"),
      }),
    );
  }

  if (state.showEagleBtn) {
    const menuItems = [{ label: "默认", value: null }];
    state.eagleFolders.forEach((folder) => {
      menuItems.push({ label: folder, value: folder });
    });

    toolbar.appendChild(
      createActionGroup({
        label: "导入Eagle",
        icon: chrome.runtime.getURL("icons/eagle_white.png"),
        primary: true,
        menuItems,
        onTrigger: (event, folderName, button) =>
          handleDownloadAction(event, button, "eagle", folderName),
      }),
    );
  }

  if (state.showFeishuBtn) {
    toolbar.appendChild(
      createActionGroup({
        label: "导入飞书",
        icon: chrome.runtime.getURL("icons/feishu_white.png"),
        primary: true,
        menuItems: state.feishuLinks.map((item) => ({
          label: item.name,
          value: item.link,
          selected: item.selected,
        })),
        onTrigger: (event, link, button) =>
          handleFeishuAction(event, button, link),
      }),
    );
  }

  if (!toolbar.children.length) {
    existing?.remove();
    return;
  }

  if (!existing) {
    document.body.appendChild(toolbar);
  }
}

function createActionGroup({
  label,
  icon,
  primary = false,
  menuItems = [],
  onTrigger,
}) {
  const group = document.createElement("div");
  group.className = "hc-dy-action-group";

  const button = document.createElement("button");
  button.type = "button";
  button.className = `hc-dy-btn${primary ? " hc-dy-btn-primary" : ""}`;
  button.dataset.defaultLabel = label;
  button.innerHTML = `
    <img class="hc-dy-btn-icon" src="${icon}" alt="">
    <span class="hc-dy-btn-label">${label}</span>
  `;
  button.addEventListener("click", (event) => onTrigger(event, null, button));
  group.appendChild(button);

  if (menuItems.length > 1) {
    const arrowButton = document.createElement("button");
    arrowButton.type = "button";
    arrowButton.className = "hc-dy-btn hc-dy-btn-split";
    arrowButton.setAttribute("aria-label", "打开更多选项");
    arrowButton.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `;

    const menu = document.createElement("div");
    menu.className = "hc-dy-dropdown";

    menuItems.forEach((item) => {
      const menuButton = document.createElement("button");
      menuButton.type = "button";
      menuButton.className = `hc-dy-dropdown-item${
        item.selected ? " is-selected" : ""
      }`;
      menuButton.textContent = item.label;
      menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        closeAllDropdowns();
        onTrigger(event, item.value, button);
      });
      menu.appendChild(menuButton);
    });

    arrowButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleDropdown(arrowButton, menu);
    });

    group.appendChild(arrowButton);
    group.appendChild(menu);
  }

  return group;
}

function toggleDropdown(toggleButton, menu) {
  const willOpen = !menu.classList.contains("is-open");
  closeAllDropdowns();

  if (!willOpen) {
    return;
  }

  menu.classList.add("is-open");
  toggleButton.classList.add("is-active");
}

function closeAllDropdowns() {
  document.querySelectorAll(".hc-dy-dropdown.is-open").forEach((menu) => {
    menu.classList.remove("is-open");
  });
  document.querySelectorAll(".hc-dy-btn-split.is-active").forEach((button) => {
    button.classList.remove("is-active");
  });
}

function handleDocumentClick(event) {
  if (!event.target.closest(".hc-dy-action-group")) {
    closeAllDropdowns();
  }

  const modal = document.getElementById(UI_IDS.modal);
  if (modal && event.target === modal) {
    closeModal();
  }
}

function handleDocumentKeydown(event) {
  if (event.key === "Escape") {
    closeModal();
    closeAllDropdowns();
  }
}

function shouldShowToolbar() {
  if (!ENABLE_PAGE_TOOLBAR) {
    return false;
  }

  if (!/www\.douyin\.com$/u.test(location.hostname)) {
    return false;
  }

  if (document.getElementById("RENDER_DATA")) {
    return true;
  }

  if (location.search.includes("modal_id=")) {
    return true;
  }

  return /\/(video|note|discover|jingxuan)\b/u.test(location.pathname);
}

function removeToolbar() {
  document.getElementById(UI_IDS.toolbar)?.remove();
}

async function handleDownloadAction(event, button, mode, folderName = null) {
  event.preventDefault();
  event.stopPropagation();
  closeAllDropdowns();

  if (button.dataset.busy === "1") {
    return;
  }

  setButtonState(button, mode === "local" ? "下载中..." : "导入中...", true);

  try {
    const work = await extractCurrentWork();

    await sendRuntimeMessage({
      action: "download_images",
      images: work.mediaUrls,
      folderName,
      mode,
      importMode: state.eagleCreateFolder ? "folder" : "direct",
      metadata: {
        title: work.title,
        description: work.description,
        tags: work.tagsForEagle,
        url: work.url,
        website: work.url,
      },
    });

    setButtonState(button, mode === "local" ? "已提交" : "已导入");
    window.setTimeout(
      () => resetButtonState(button),
      mode === "local" ? 1200 : 1400,
    );
  } catch (error) {
    console.error("Douyin collection failed:", error);
    showError(getErrorMessage(error));
    setButtonState(button, "失败", false, true);
    window.setTimeout(() => resetButtonState(button), 1400);
  }
}

async function handleFeishuAction(event, button, linkOverride = null) {
  event.preventDefault();
  event.stopPropagation();
  closeAllDropdowns();

  if (button.dataset.busy === "1") {
    return;
  }

  const targetLink = linkOverride || getSelectedFeishuLink();

  try {
    if (!state.feishuAppId || !state.feishuAppSecret || !targetLink) {
      throw new Error("请先在插件设置中配置飞书应用、密钥和飞书表格链接");
    }

    setButtonState(button, "准备中...", true);

    const work = await extractCurrentWork();
    const accessToken = await getFeishuToken();
    setButtonState(button, "解析表格...", true);

    const appToken = await getFeishuAppToken(accessToken, targetLink);
    const tableId = getFeishuTableId(targetLink);

    if (!tableId) {
      throw new Error("当前飞书链接缺少 table 参数，请使用具体的数据表链接");
    }

    await ensureFeishuFields(accessToken, appToken, tableId, (text) => {
      setButtonState(button, text, true);
    });

    const fields = buildFeishuRecordFields(work);

    if (state.feishuSyncMedia) {
      fields["图片|视频"] = await uploadWorkMediaToFeishu(
        work,
        accessToken,
        appToken,
        (text) => setButtonState(button, text, true),
      );
    }

    setButtonState(button, "写入记录...", true);
    await addFeishuRecord(accessToken, appToken, tableId, { fields });

    setButtonState(button, "已同步");
    window.setTimeout(() => resetButtonState(button), 1600);
  } catch (error) {
    console.error("Douyin Feishu sync failed:", error);
    showError(formatFeishuError(error));
    setButtonState(button, "失败", false, true);
    window.setTimeout(() => resetButtonState(button), 1600);
  }
}

function setButtonState(button, label, busy = false, isError = false) {
  const labelNode = button.querySelector(".hc-dy-btn-label");
  if (labelNode) {
    labelNode.textContent = label;
  }

  button.dataset.busy = busy ? "1" : "0";
  button.classList.toggle("is-busy", busy);
  button.classList.toggle("is-error", isError);
}

function resetButtonState(button) {
  button.dataset.busy = "0";
  button.classList.remove("is-busy", "is-error");

  const labelNode = button.querySelector(".hc-dy-btn-label");
  if (labelNode) {
    labelNode.textContent = button.dataset.defaultLabel || "";
  }
}

function getSelectedFeishuLink() {
  if (!state.feishuLinks.length) {
    return null;
  }

  const selected = state.feishuLinks.find((item) => item.selected);
  return (selected || state.feishuLinks[0]).link;
}

async function extractCurrentWork() {
  const domContext = extractDomContext();
  const { renderData, htmlText } = await loadRenderArtifacts(domContext.mediaUrls || []);
  const preferredMediaUrls = domContext?.mediaUrls || [];
  const detail = findWorkDetail(
    renderData,
    getCurrentAwemeId(),
    preferredMediaUrls,
  );
  const renderContext = detail ? normalizeDetailContext(detail) : null;
  const htmlContext = extractHtmlFallbackContext(htmlText);
  const preMerged = mergeWorkContexts(renderContext, htmlContext);
  const merged = mergeWorkContexts(preMerged, domContext);
  const videoUrls = dedupe(
    [
      ...(renderContext?.mediaUrls || []),
      ...(htmlContext?.mediaUrls || []),
      ...(domContext?.mediaUrls || []),
      ...(merged.mediaUrls || []),
    ].filter(isProbablyVideoUrl),
  );
  const shouldForceVideo =
    renderContext?.noteType === "视频" ||
    domContext?.noteType === "视频" ||
    isLikelyVideoPage();

  if (shouldForceVideo) {
    merged.noteType = "视频";
    merged.mediaUrls = videoUrls;
  }

  if (!merged.mediaUrls.length) {
    throw new Error(
      shouldForceVideo
        ? "未识别到当前抖音视频地址，请先打开当前视频后等待页面加载完成再采集"
        : "未识别到可收藏的抖音作品，请先打开具体的视频或图文详情页",
    );
  }

  merged.awemeId = merged.awemeId || getAwemeIdFromUrl() || String(Date.now());
  merged.url = location.href;
  merged.title = buildWorkTitle(merged);
  merged.description = merged.description || merged.title;
  merged.noteType =
    merged.noteType ||
    (merged.mediaUrls.some(isProbablyVideoUrl) ? "视频" : "图文");
  merged.tags = dedupe(
    merged.tags
      .filter(Boolean)
      .map((tag) => tag.replace(/^#/, "").trim())
      .filter(Boolean),
  );
  merged.tagsForEagle = buildEagleTags(merged);
  merged.publishedAt = merged.publishedAt || "";
  merged.stats = {
    diggCount: toNumber(merged.stats?.diggCount),
    commentCount: toNumber(merged.stats?.commentCount),
    collectCount: toNumber(merged.stats?.collectCount),
    shareCount: toNumber(merged.stats?.shareCount),
  };

  if (!merged.author) {
    merged.author = "抖音作者";
  }

  return merged;
}

function parseRenderData() {
  const element = document.getElementById("RENDER_DATA");
  if (!element || !element.textContent) {
    return null;
  }

  const raw = element.textContent.trim();
  const candidates = [raw];
  const decoded = safeDecodeURIComponent(raw);
  if (decoded && decoded !== raw) {
    candidates.unshift(decoded);
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch (_error) {
      continue;
    }
  }

  return null;
}

async function loadRenderArtifacts(preferredMediaUrls = []) {
  const renderData = parseRenderData();
  const awemeId = getCurrentAwemeId();

  if (renderData) {
    const renderDetail = findWorkDetail(renderData, awemeId, preferredMediaUrls);
    const renderContext = renderDetail ? normalizeDetailContext(renderDetail) : null;
    if (renderContext?.mediaUrls?.length) {
      return { renderData, htmlText: "" };
    }
  }

  const candidates = [location.href];

  if (awemeId) {
    candidates.push(`https://www.douyin.com/discover?modal_id=${awemeId}`);
    candidates.push(`https://www.douyin.com/jingxuan?modal_id=${awemeId}`);
    candidates.push(`https://www.douyin.com/video/${awemeId}`);
    candidates.push(`https://www.douyin.com/note/${awemeId}`);
  }

  let lastHtmlText = "";
  let lastRenderData = renderData;

  for (const candidate of dedupe(candidates.filter(Boolean))) {
    try {
      const htmlText = await fetchHtmlText(candidate);
      if (!htmlText) {
        continue;
      }

      lastHtmlText = htmlText;
      const parsed = parseRenderDataFromHtml(htmlText);
      if (!parsed) {
        continue;
      }

      lastRenderData = parsed;
      const detail = findWorkDetail(parsed, awemeId, preferredMediaUrls);
      const context = detail ? normalizeDetailContext(detail) : null;
      if (context?.mediaUrls?.length) {
        return { renderData: parsed, htmlText };
      }
    } catch (error) {
      console.warn("Failed to fetch Douyin HTML:", candidate, error);
    }
  }

  return {
    renderData: lastRenderData,
    htmlText: lastHtmlText,
  };
}

function parseRenderDataFromHtml(htmlText) {
  if (!htmlText) {
    return null;
  }

  const matched = htmlText.match(
    /<script[^>]*id=["']RENDER_DATA["'][^>]*>([\s\S]*?)<\/script>/iu,
  );

  if (!matched || !matched[1]) {
    return null;
  }

  const raw = matched[1].trim();
  const candidates = [raw];
  const decoded = safeDecodeURIComponent(raw);
  if (decoded && decoded !== raw) {
    candidates.unshift(decoded);
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch (_error) {
      continue;
    }
  }

  return null;
}

function getCurrentAwemeId() {
  return getAwemeIdFromUrl();
}

async function fetchHtmlText(url) {
  const response = await fetch(url, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`请求页面失败：${response.status}`);
  }

  return response.text();
}

function extractHtmlFallbackContext(htmlText) {
  if (!htmlText) {
    return null;
  }

  const title = firstNonEmpty(
    matchText(htmlText, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/iu),
    matchText(htmlText, /<title[^>]*>([^<]+)<\/title>/iu).replace(/\s*-\s*抖音$/u, ""),
    "",
  );
  const description = firstNonEmpty(
    matchText(htmlText, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/iu),
    title,
  );
  const author = firstNonEmpty(
    matchText(htmlText, /"nickname":"([^"]+)"/u),
    matchText(htmlText, /"authorName":"([^"]+)"/u),
    "",
  );
  const videoUrls = extractVideoUrlsFromHtml(htmlText);
  const imageUrls = extractImageUrlsFromHtml(htmlText);

  return {
    awemeId: getCurrentAwemeId(),
    title,
    description,
    author,
    noteType: videoUrls.length ? "视频" : imageUrls.length ? "图文" : "",
    mediaUrls: videoUrls.length ? videoUrls : imageUrls,
    tags: dedupe([...extractHashtagsFromText(description), "抖音"]),
    stats: {},
    publishedAt: "",
  };
}

function extractVideoUrlsFromHtml(htmlText) {
  const clean = cleanupEncodedText(htmlText);
  const regexes = [
    /https?:\/\/[^\s"'<>]+mime_type=video_[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]+\.mp4[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]*douyinvod\.com[^\s"'<>]*/giu,
  ];

  return dedupe(
    regexes
      .flatMap((pattern) => clean.match(pattern) || [])
      .map(normalizeUrl)
      .filter(isHttpUrl),
  );
}

function extractImageUrlsFromHtml(htmlText) {
  const clean = cleanupEncodedText(htmlText);
  const regexes = [
    /https?:\/\/[^\s"'<>]*(?:douyinpic|byteimg|tos-cn)[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)[^\s"'<>]*/giu,
  ];

  return dedupe(
    regexes
      .flatMap((pattern) => clean.match(pattern) || [])
      .map(normalizeUrl)
      .filter((url) => isHttpUrl(url) && !isProbablyVideoUrl(url)),
  );
}

function cleanupEncodedText(value) {
  return String(value || "")
    .replace(/\\u002F/giu, "/")
    .replace(/\\u003A/giu, ":")
    .replace(/\\u003F/giu, "?")
    .replace(/\\u0026/giu, "&")
    .replace(/\\u003D/giu, "=")
    .replace(/\\u0025/giu, "%")
    .replace(/\\u003C/giu, "<")
    .replace(/\\u003E/giu, ">")
    .replace(/\\\//gu, "/")
    .replace(/\\"/gu, '"')
    .replace(/\\n/gu, " ")
    .replace(/\\r/gu, " ")
    .replace(/\\t/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
}

function matchText(source, pattern) {
  const matched = String(source || "").match(pattern);
  return cleanupEncodedText(matched?.[1] || "");
}

function findWorkDetail(renderData, targetAwemeId = "", preferredMediaUrls = []) {
  if (!renderData || typeof renderData !== "object") {
    return null;
  }

  const hasPreferredMedia = Array.isArray(preferredMediaUrls) && preferredMediaUrls.length > 0;
  let fallback = null;
  let mediaMatchedFallback = null;
  const consider = (candidate) => {
    if (!isValidWorkDetail(candidate)) {
      return null;
    }

    if (!fallback) {
      fallback = candidate;
    }

    if (!mediaMatchedFallback && matchesWorkDetailMedia(candidate, preferredMediaUrls)) {
      mediaMatchedFallback = candidate;
    }

    if (targetAwemeId && isMatchingWorkDetail(candidate, targetAwemeId)) {
      return candidate;
    }

    if (!targetAwemeId && hasPreferredMedia && matchesWorkDetailMedia(candidate, preferredMediaUrls)) {
      return candidate;
    }

    if (!targetAwemeId && !hasPreferredMedia) {
      return candidate;
    }

    return null;
  };

  const appDetail = renderData?.app?.videoDetail;
  const appMatched = consider(appDetail);
  if (appMatched) {
    return appMatched;
  }

  const explicit = findObjectByKey(renderData, "videoDetail", 6);
  const explicitMatched = consider(explicit);
  if (explicitMatched) {
    return explicitMatched;
  }

  const queue = [renderData];
  const visited = new Set();

  while (queue.length) {
    const current = queue.shift();
    if (!current || typeof current !== "object") {
      continue;
    }

    if (visited.has(current)) {
      continue;
    }
    visited.add(current);

    const matched = consider(current);
    if (matched) {
      return matched;
    }

    if (Array.isArray(current)) {
      current
        .slice(0, targetAwemeId || preferredMediaUrls.length ? 200 : 20)
        .forEach((item) => queue.push(item));
      continue;
    }

    Object.values(current).forEach((value) => {
      if (value && typeof value === "object") {
        queue.push(value);
      }
    });
  }

  return mediaMatchedFallback || fallback;
}

function isValidWorkDetail(value) {
  if (!value || typeof value !== "object") {
    return false;
  }

  const hasId = Boolean(value.awemeId || value.aweme_id || value.groupId);
  const hasMedia = Boolean(value.video) || hasNonEmptyArray(value.images);
  const hasAuthor = Boolean(value.authorInfo || value.author || value.authorUserId);

  return hasId && hasMedia && hasAuthor;
}

function getWorkDetailId(detail) {
  return String(
    detail?.awemeId ||
      detail?.aweme_id ||
      detail?.groupId ||
      detail?.group_id ||
      detail?.itemId ||
      detail?.item_id ||
      detail?.id ||
      "",
  ).trim();
}

function isMatchingWorkDetail(detail, targetAwemeId) {
  if (!detail) {
    return false;
  }

  if (!targetAwemeId) {
    return true;
  }

  return getWorkDetailId(detail) === String(targetAwemeId).trim();
}

function findObjectByKey(input, targetKey, maxDepth) {
  const queue = [{ value: input, depth: 0 }];
  const visited = new Set();

  while (queue.length) {
    const { value, depth } = queue.shift();
    if (!value || typeof value !== "object") {
      continue;
    }

    if (visited.has(value)) {
      continue;
    }
    visited.add(value);

    if (!Array.isArray(value) && targetKey in value) {
      return value[targetKey];
    }

    if (depth >= maxDepth) {
      continue;
    }

    const iterable = Array.isArray(value) ? value : Object.values(value);
    iterable.forEach((item) => {
      if (item && typeof item === "object") {
        queue.push({ value: item, depth: depth + 1 });
      }
    });
  }

  return null;
}

function normalizeDetailContext(detail) {
  const authorInfo = detail.authorInfo || detail.author || {};
  const description = firstNonEmpty(detail.desc, detail.itemTitle, detail.caption, "");
  const videoUrl = pickBestVideoUrl(detail.video, detail.download);
  const imageUrls = extractImageUrls(detail.images, detail.imageInfos);
  const mediaUrls = videoUrl ? [videoUrl] : imageUrls;
  const textExtraTags = Array.isArray(detail.textExtra)
    ? detail.textExtra
        .map((item) => item?.hashtagName || item?.name || "")
        .filter(Boolean)
    : [];

  return {
    awemeId: String(
      detail.awemeId || detail.aweme_id || detail.groupId || getAwemeIdFromUrl() || "",
    ),
    author: firstNonEmpty(
      authorInfo.nickname,
      authorInfo.remarkName,
      detail.nickname,
      "",
    ),
    description,
    title: firstNonEmpty(detail.itemTitle, description, document.title),
    mediaUrls: dedupe(mediaUrls.filter(Boolean)),
    noteType: videoUrl ? "视频" : imageUrls.length ? "图文" : "",
    tags: dedupe([
      ...textExtraTags,
      ...extractHashtagsFromText(description),
      "抖音",
    ]),
    publishedAt: formatTimestamp(detail.createTime),
    stats: {
      diggCount: detail.stats?.diggCount ?? detail.statistics?.diggCount,
      commentCount: detail.stats?.commentCount ?? detail.statistics?.commentCount,
      collectCount: detail.stats?.collectCount ?? detail.statistics?.collectCount,
      shareCount: detail.stats?.shareCount ?? detail.statistics?.shareCount,
    },
  };
}

function extractDomContext() {
  const mediaRoot = getPreferredMediaRoot();
  const videoNodes = collectScopedNodes(mediaRoot, "video");
  const imageNodes = collectScopedNodes(mediaRoot, "img");
  const likelyVideoPage = isLikelyVideoPage();
  const videoUrls = dedupe(
    videoNodes
      .map((node) => {
        return (
          node.currentSrc ||
          node.src ||
          node.querySelector("source")?.src ||
          ""
        );
      })
      .map(normalizeUrl)
      .filter((url) => isHttpUrl(url) && !url.startsWith("blob:")),
  );

  const imageUrls = dedupe(
    imageNodes
      .map((img) => ({
        src: normalizeUrl(img.currentSrc || img.src || ""),
        width: img.naturalWidth || img.width || 0,
        height: img.naturalHeight || img.height || 0,
      }))
      .filter((item) => {
        if (!isHttpUrl(item.src)) {
          return false;
        }
        if (item.width < 240 || item.height < 240) {
          return false;
        }
        return !/avatar|aweme-avatar|icon|logo/iu.test(item.src);
      })
      .sort((a, b) => b.width * b.height - a.width * a.height)
      .map((item) => item.src),
  );

  const title = firstNonEmpty(
    getText("h1"),
    getMetaContent('meta[property="og:title"]'),
    document.title.replace(/\s*-\s*抖音$/u, "").trim(),
  );
  const description = firstNonEmpty(
    getMetaContent('meta[name="description"]'),
    getText('[data-e2e*="desc"]'),
    getText('[class*="desc"]'),
    title,
  );
  const author = firstNonEmpty(
    getText('[data-e2e*="user"] a'),
    getText('[class*="author"] a'),
    getText('[class*="author"]'),
    "",
  );

  return {
    awemeId: getAwemeIdFromUrl(),
    title,
    description,
    author,
    noteType:
      videoUrls.length || likelyVideoPage
        ? "视频"
        : imageUrls.length
          ? "图文"
          : "",
    mediaUrls: videoUrls.length ? [videoUrls[0]] : likelyVideoPage ? [] : imageUrls,
    tags: dedupe(extractHashtagsFromText(description)),
    stats: {},
    publishedAt: "",
  };
}

function getPreferredMediaRoot() {
  const preferredVideo = Array.from(document.querySelectorAll("video")).find(isVisibleMediaNode);
  if (preferredVideo) {
    return (
      preferredVideo.closest(
        '[class*="player"], [class*="Player"], [class*="modal"], [class*="Modal"], [class*="detail"], [class*="Detail"], article, main, section',
      ) ||
      preferredVideo.parentElement ||
      document
    );
  }

  const preferredImage = Array.from(document.querySelectorAll("img")).find((node) => {
    return isVisibleMediaNode(node) && (node.naturalWidth || node.width || 0) >= 240;
  });

  return preferredImage?.closest(
    '[class*="modal"], [class*="Modal"], [class*="detail"], [class*="Detail"], article, main, section',
  ) || preferredImage?.parentElement || document;
}

function collectScopedNodes(root, selector) {
  const targetRoot = root && typeof root.querySelectorAll === "function" ? root : document;
  const scoped = Array.from(targetRoot.querySelectorAll(selector));

  if (scoped.length) {
    return scoped;
  }

  return Array.from(document.querySelectorAll(selector));
}

function isVisibleMediaNode(node) {
  if (!node || typeof node.getBoundingClientRect !== "function") {
    return false;
  }

  const rect = node.getBoundingClientRect();
  if (rect.width < 120 || rect.height < 120) {
    return false;
  }

  const style = window.getComputedStyle(node);
  return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
}

function mergeWorkContexts(renderContext, domContext) {
  const source = renderContext || {};
  const fallback = domContext || {};
  const mediaUrls = dedupe([
    ...(source.mediaUrls || []),
    ...(source.mediaUrls?.length ? [] : fallback.mediaUrls || []),
  ]).filter(Boolean);

  return {
    awemeId: source.awemeId || fallback.awemeId || "",
    title: firstNonEmpty(source.title, fallback.title, ""),
    description: firstNonEmpty(source.description, fallback.description, ""),
    author: firstNonEmpty(source.author, fallback.author, ""),
    noteType: firstNonEmpty(source.noteType, fallback.noteType, ""),
    mediaUrls,
    tags: dedupe([...(source.tags || []), ...(fallback.tags || []), "抖音"]),
    stats: {
      ...(fallback.stats || {}),
      ...(source.stats || {}),
    },
    publishedAt: firstNonEmpty(source.publishedAt, fallback.publishedAt, ""),
    url: location.href,
  };
}

function pickBestVideoUrl(video, downloadInfo) {
  const candidates = [];
  const addCandidate = (url, score = 0) => {
    const normalized = normalizeUrl(url);
    if (isHttpUrl(normalized)) {
      candidates.push({ url: normalized, score });
    }
  };

  const bitRateList = Array.isArray(video?.bitRateList) ? video.bitRateList : [];
  bitRateList.forEach((item, index) => {
    const score = Number(item?.bitRate || 0) + (bitRateList.length - index);
    extractUrlArray(item?.playAddr).forEach((url) => addCandidate(url, score));
  });

  extractUrlArray(video?.playAddr).forEach((url) => addCandidate(url, 500));
  extractUrlArray(video?.playApi).forEach((url) => addCandidate(url, 300));
  extractUrlArray(downloadInfo?.urlList).forEach((url) => addCandidate(url, 200));

  if (!candidates.length) {
    return "";
  }

  candidates.sort((left, right) => right.score - left.score);
  return candidates[0].url;
}

function collectVideoCandidateUrls(video, downloadInfo) {
  return dedupe(
    [
      ...(Array.isArray(video?.bitRateList)
        ? video.bitRateList.flatMap((item) => extractUrlArray(item?.playAddr))
        : []),
      ...extractUrlArray(video?.playAddr),
      ...extractUrlArray(video?.playApi),
      ...extractUrlArray(downloadInfo?.urlList),
    ]
      .map(normalizeUrl)
      .filter(isHttpUrl),
  );
}

function matchesWorkDetailMedia(detail, preferredMediaUrls) {
  const preferredKeys = new Set(
    (Array.isArray(preferredMediaUrls) ? preferredMediaUrls : [])
      .map(toComparableMediaKey)
      .filter(Boolean),
  );

  if (!preferredKeys.size) {
    return false;
  }

  const candidateUrls = dedupe([
    ...collectVideoCandidateUrls(detail?.video, detail?.download),
    ...extractImageUrls(detail?.images, detail?.imageInfos),
  ]);

  return candidateUrls.some((url) => preferredKeys.has(toComparableMediaKey(url)));
}

function toComparableMediaKey(url) {
  const normalized = normalizeUrl(url);
  if (!normalized) {
    return "";
  }

  try {
    const target = new URL(normalized);
    return `${target.hostname}${target.pathname}`.toLowerCase();
  } catch (_error) {
    return normalized.split("?")[0].toLowerCase();
  }
}

function extractImageUrls(images, imageInfos) {
  const urls = [];
  const items = [];

  if (Array.isArray(images)) {
    items.push(...images);
  }

  if (typeof imageInfos === "string" && imageInfos.trim()) {
    try {
      const parsed = JSON.parse(imageInfos);
      if (Array.isArray(parsed)) {
        items.push(...parsed);
      } else if (parsed && typeof parsed === "object") {
        items.push(parsed);
      }
    } catch (_error) {
      // Ignore invalid imageInfos payloads.
    }
  }

  items.forEach((item) => {
    const candidates = Array.from(collectNestedUrls(item));
    const filtered = candidates
      .map(normalizeUrl)
      .filter((url) => isHttpUrl(url) && !isProbablyVideoUrl(url));

    if (filtered.length) {
      filtered.sort((left, right) => scoreImageUrl(right) - scoreImageUrl(left));
      urls.push(filtered[0]);
    }
  });

  return dedupe(urls);
}

function collectNestedUrls(input, depth = 0, output = new Set()) {
  if (!input || depth > 6) {
    return output;
  }

  if (typeof input === "string") {
    if (isHttpUrl(input)) {
      output.add(input);
    }
    return output;
  }

  if (Array.isArray(input)) {
    input.forEach((item) => collectNestedUrls(item, depth + 1, output));
    return output;
  }

  if (typeof input === "object") {
    Object.values(input).forEach((value) => {
      collectNestedUrls(value, depth + 1, output);
    });
  }

  return output;
}

function scoreImageUrl(url) {
  let score = url.length;
  if (/origin|1080|2160|4k|large/iu.test(url)) {
    score += 100;
  }
  if (/douyinpic|byteimg|tos-cn/iu.test(url)) {
    score += 20;
  }
  return score;
}

function extractUrlArray(value) {
  if (!value) {
    return [];
  }

  if (typeof value === "string") {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => extractUrlArray(item));
  }

  if (typeof value === "object") {
    if (typeof value.src === "string") {
      return [value.src];
    }
    if (Array.isArray(value.urlList)) {
      return value.urlList.filter((item) => typeof item === "string");
    }
  }

  return [];
}

function buildWorkTitle(work) {
  const rawTitle = firstNonEmpty(work.title, work.description, "");
  const cleanTitle = sanitizeFileName(rawTitle).replace(/\s+/g, " ").trim();
  const authorPrefix = work.author ? `${work.author}-` : "";

  if (cleanTitle) {
    return `${authorPrefix}${cleanTitle}`.slice(0, 80);
  }

  return `${authorPrefix || "抖音作品-"}${work.awemeId}`.slice(0, 80);
}

function buildEagleTags(work) {
  const tags = [...work.tags];
  if (state.eagleAuthorTag && work.author) {
    tags.push(`@${work.author}`);
  }
  return dedupe(tags);
}

function buildFeishuRecordFields(work) {
  return {
    作品链接: {
      text: work.title,
      link: work.url,
    },
    作品标题: work.title,
    作者: work.author,
    内容类型: work.noteType,
    文案: work.description,
    标签: work.tags.join(" "),
    点赞数: toNumber(work.stats.diggCount),
    评论数: toNumber(work.stats.commentCount),
    收藏数: toNumber(work.stats.collectCount),
    分享数: toNumber(work.stats.shareCount),
    发布时间: work.publishedAt,
  };
}

async function uploadWorkMediaToFeishu(work, accessToken, appToken, onProgress) {
  const fileTokens = [];
  const total = work.mediaUrls.length;

  if (!total) {
    return fileTokens;
  }

  for (let index = 0; index < work.mediaUrls.length; index += 1) {
    const mediaUrl = work.mediaUrls[index];
    const isVideo = isProbablyVideoUrl(mediaUrl);
    const fileName = buildMediaFileName(work, mediaUrl, index, isVideo);

    onProgress(`上传附件 ${index + 1}/${total}`);
    const binaryContent = await getFileBinaryContent(mediaUrl);

    if (binaryContent.byteLength > 20 * 1024 * 1024) {
      fileTokens.push(
        await multipartUploadMediaToFeishu(
          accessToken,
          appToken,
          fileName,
          "bitable_file",
          binaryContent,
        ),
      );
    } else {
      fileTokens.push(
        await uploadMediaToFeishu(
          accessToken,
          appToken,
          fileName,
          "bitable_file",
          binaryContent,
        ),
      );
    }
  }

  return fileTokens;
}

async function getFeishuToken() {
  if (tokenData && tokenData.expire > Date.now()) {
    return tokenData.token;
  }

  const json = await requestFeishuJson({
    url: "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
    method: "POST",
    data: {
      app_id: state.feishuAppId,
      app_secret: state.feishuAppSecret,
    },
  });

  if (json.code !== 0) {
    throw {
      message: "获取飞书访问令牌失败",
      errorDetails: json,
    };
  }

  tokenData = {
    token: json.tenant_access_token,
    expire: Date.now() + Number(json.expire || 0) * 1000,
  };

  return tokenData.token;
}

async function getFeishuAppToken(accessToken, link) {
  const url = new URL(link);
  const segments = url.pathname.split("/").filter(Boolean);

  if (segments.length < 2) {
    throw new Error("请输入正确的飞书多维表格链接");
  }

  if (segments[segments.length - 2] === "base") {
    return segments[segments.length - 1];
  }

  const wikiToken = segments[segments.length - 1];
  const json = await requestFeishuJson({
    url:
      "https://open.feishu.cn/open-apis/wiki/v2/spaces/get_node?obj_type=wiki&token=" +
      wikiToken,
    method: "GET",
    headers: buildFeishuAuthHeaders(accessToken),
  });

  if (json.code !== 0) {
    throw {
      message: "获取知识空间节点失败",
      errorDetails: json,
    };
  }

  return json.data?.node?.obj_token;
}

function getFeishuTableId(link) {
  try {
    return new URL(link).searchParams.get("table") || "";
  } catch (_error) {
    return "";
  }
}

async function ensureFeishuFields(accessToken, appToken, tableId, onProgress) {
  const existing = await requestFeishuJson({
    url: `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/fields`,
    method: "GET",
    headers: buildFeishuAuthHeaders(accessToken),
  });

  if (existing.code !== 0) {
    throw {
      message: "检查多维表格字段失败",
      errorDetails: existing,
    };
  }

  const items = Array.isArray(existing.data?.items) ? existing.data.items : [];
  const missing = [];
  const conflicts = [];

  FEISHU_FIELDS.forEach((definition) => {
    const matched = items.find((item) => item.field_name === definition.field_name);
    if (!matched) {
      missing.push(definition);
      return;
    }

    if (
      definition.expectedUiType &&
      matched.ui_type &&
      matched.ui_type !== definition.expectedUiType
    ) {
      conflicts.push(`${definition.field_name}（应为 ${definition.expectedUiType}）`);
    }
  });

  if (conflicts.length) {
    throw new Error(
      `当前飞书表格字段类型不匹配：${conflicts.join("、")}。请调整字段类型或改用新表格。`,
    );
  }

  for (let index = 0; index < missing.length; index += 1) {
    onProgress(`检查表结构 ${index + 1}/${missing.length}`);
    const definition = missing[index];
    const json = await requestFeishuJson({
      url: `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/fields`,
      method: "POST",
      headers: buildFeishuAuthHeaders(accessToken),
      data: {
        field_name: definition.field_name,
        type: definition.type,
        ...(definition.property ? { property: definition.property } : {}),
      },
    });

    if (json.code !== 0) {
      throw {
        message: `添加飞书字段失败：${definition.field_name}`,
        errorDetails: json,
      };
    }
  }
}

async function addFeishuRecord(accessToken, appToken, tableId, data) {
  const json = await requestFeishuJson({
    url: `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records`,
    method: "POST",
    headers: buildFeishuAuthHeaders(accessToken),
    data,
  });

  if (json.code !== 0) {
    throw {
      message: "写入飞书记录失败",
      errorDetails: json,
    };
  }

  return json.data;
}

async function uploadMediaToFeishu(
  accessToken,
  parentNode,
  fileName,
  parentType,
  binaryContent,
) {
  const base64 = await blobToBase64(
    new Blob([binaryContent], { type: "application/octet-stream" }),
  );

  const json = await requestFeishuJson({
    url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_all",
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    fileData: {
      parent_type: parentType,
      parent_node: parentNode,
      file_name: fileName,
      binaryContent: base64,
    },
    isFormData: true,
  });

  if (json.code !== 0) {
    throw {
      message: "上传飞书文件失败",
      errorDetails: json,
    };
  }

  return { file_token: json.data?.file_token };
}

async function multipartUploadMediaToFeishu(
  accessToken,
  parentNode,
  fileName,
  parentType,
  binaryContent,
) {
  const prepared = await requestFeishuJson({
    url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_prepare",
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    data: {
      extra: JSON.stringify({ drive_route_token: parentNode }),
      file_name: fileName,
      parent_node: parentNode,
      parent_type: parentType,
      size: binaryContent.byteLength,
    },
  });

  if (prepared.code !== 0) {
    throw {
      message: "飞书分片上传预处理失败",
      errorDetails: prepared,
    };
  }

  const uploadId = prepared.data?.upload_id;
  const blockSize = prepared.data?.block_size;
  const blockNum = prepared.data?.block_num;

  for (let index = 0; index < blockNum; index += 1) {
    const start = index * blockSize;
    const end = Math.min(start + blockSize, binaryContent.byteLength);
    const chunk = binaryContent.slice(start, end);
    const base64 = await blobToBase64(
      new Blob([chunk], { type: "application/octet-stream" }),
    );

    const uploaded = await requestFeishuJson({
      url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_part",
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      fileData: {
        upload_id: uploadId,
        seq: index,
        size: chunk.byteLength,
        binaryContent: base64,
      },
      isFormData: true,
    });

    if (uploaded.code !== 0) {
      throw {
        message: `飞书分片上传失败，第 ${index + 1} 片未成功`,
        errorDetails: uploaded,
      };
    }
  }

  const finished = await requestFeishuJson({
    url: "https://open.feishu.cn/open-apis/drive/v1/medias/upload_finish",
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    data: {
      upload_id: uploadId,
      block_num: blockNum,
    },
  });

  if (finished.code !== 0) {
    throw {
      message: "飞书分片上传完成失败",
      errorDetails: finished,
    };
  }

  return { file_token: finished.data?.file_token };
}

async function requestFeishuJson(payload) {
  const response = await sendRuntimeMessage({
    action: "feishu_api_request",
    ...payload,
  });

  if (!response || response.success === false) {
    throw new Error(response?.error || "飞书请求失败");
  }

  return response.data;
}

function buildFeishuAuthHeaders(accessToken) {
  return {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
}

function buildMediaFileName(work, url, index, isVideo) {
  const ext = getFileExtension(url, isVideo);
  const base = sanitizeFileName(work.title || `抖音作品-${work.awemeId}`);
  return `${base}-${index + 1}.${ext}`.slice(0, 120);
}

function getFileExtension(url, isVideo) {
  try {
    const pathname = new URL(url).pathname;
    const match = pathname.match(/\.([a-zA-Z0-9]{2,5})$/u);
    if (match) {
      return match[1].toLowerCase();
    }
  } catch (_error) {
    // Ignore malformed URLs and fall back to defaults.
  }

  return isVideo ? "mp4" : "jpg";
}

async function getFileBinaryContent(url) {
  const response = await fetch(url, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`获取媒体失败：${response.status}`);
  }

  return response.arrayBuffer();
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.split(",")[1] || result);
    };
    reader.onerror = () => reject(new Error("文件读取失败"));
    reader.readAsDataURL(blob);
  });
}

function ensureModal() {
  if (document.getElementById(UI_IDS.modal) || !document.body) {
    return;
  }

  const overlay = document.createElement("div");
  overlay.id = UI_IDS.modal;
  overlay.className = "hc-dy-modal";
  overlay.innerHTML = `
    <div class="hc-dy-modal-panel" role="dialog" aria-modal="true" aria-label="提示">
      <h3 class="hc-dy-modal-title">提示</h3>
      <div id="${UI_IDS.modalMessage}" class="hc-dy-modal-message"></div>
      <div class="hc-dy-modal-actions">
        <button type="button" class="hc-dy-modal-close">关闭</button>
      </div>
    </div>
  `;

  overlay.querySelector(".hc-dy-modal-close").addEventListener("click", (event) => {
    event.preventDefault();
    closeModal();
  });

  document.body.appendChild(overlay);
}

function showError(message) {
  ensureModal();
  const overlay = document.getElementById(UI_IDS.modal);
  const messageNode = document.getElementById(UI_IDS.modalMessage);

  if (!overlay || !messageNode) {
    return;
  }

  messageNode.innerHTML = linkifyText(message);
  overlay.classList.add("show");
}

function closeModal() {
  const overlay = document.getElementById(UI_IDS.modal);
  if (overlay) {
    overlay.classList.remove("show");
  }
}

function linkifyText(text) {
  const escaped = escapeHtml(String(text || ""));
  return escaped.replace(
    /(https?:\/\/[^\s<]+)/gu,
    '<a href="$1" target="_blank" rel="noreferrer noopener">$1</a>',
  );
}

function formatFeishuError(error) {
  if (!error) {
    return "同步飞书失败";
  }

  if (error.message && !error.errorDetails) {
    return error.message;
  }

  const details = error.errorDetails || {};
  const message = error.message || details.msg || "同步飞书失败";

  if (Number(details.code) === 99991672 || Number(details.code) === 10000) {
    return `${message}：当前应用没有云文档权限，请在飞书文档中为应用补充权限。`;
  }

  if (Number(details.code) === 99991688 && state.feishuAppId) {
    return (
      `${message}：应用尚未开通所需权限，请到飞书开放平台补充权限后重试。` +
      ` https://open.feishu.cn/app/${state.feishuAppId}` +
      "/auth?q=wiki:node:read,base:field:create,base:field:read,base:record:create,docs:document.media:upload&op_from=openapi&token_type=tenant"
    );
  }

  if (details.msg) {
    let result = `${message}：${details.msg}`;
    if (details.error?.troubleshooter) {
      result += ` ${details.error.troubleshooter}`;
    } else if (details.troubleshooter) {
      result += ` ${details.troubleshooter}`;
    }
    return result;
  }

  return message;
}

function getErrorMessage(error) {
  if (!error) {
    return "处理失败";
  }
  if (typeof error === "string") {
    return error;
  }
  if (error.message) {
    return error.message;
  }
  return "处理失败";
}

function sendRuntimeMessage(payload) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(payload, (response) => {
      const runtimeError = chrome.runtime.lastError;
      if (runtimeError) {
        if (
          /The message port closed before a response was received/u.test(
            runtimeError.message || "",
          )
        ) {
          resolve(response);
          return;
        }
        reject(new Error(runtimeError.message));
        return;
      }
      resolve(response);
    });
  });
}

function isManagedNode(node) {
  return Boolean(
    node &&
      typeof node.closest === "function" &&
      (node.closest(`#${UI_IDS.toolbar}`) || node.closest(`#${UI_IDS.modal}`)),
  );
}

function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch (_error) {
    return value;
  }
}

function formatTimestamp(value) {
  if (!value) {
    return "";
  }

  const numeric = Number(value);
  if (!numeric) {
    return "";
  }

  const timestamp = numeric < 10_000_000_000 ? numeric * 1000 : numeric;
  return new Date(timestamp).toLocaleString("zh-CN", { hour12: false });
}

function firstNonEmpty(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

function getText(selector) {
  return document.querySelector(selector)?.textContent?.trim() || "";
}

function getMetaContent(selector) {
  return document.querySelector(selector)?.getAttribute("content")?.trim() || "";
}

function getAwemeIdFromUrl() {
  const pathnameMatch = location.pathname.match(/\/(?:video|note)\/(\d+)/u);
  if (pathnameMatch) {
    return pathnameMatch[1];
  }

  const searchMatch = new URLSearchParams(location.search).get("modal_id");
  return searchMatch || "";
}

function isLikelyVideoPage() {
  if (/\/video\//u.test(location.pathname)) {
    return true;
  }

  if (document.querySelector("video")) {
    return true;
  }

  return false;
}

function extractHashtagsFromText(text) {
  const matches = String(text || "").match(/#([^\s#]+)/gu) || [];
  return matches.map((item) => item.replace(/^#/, ""));
}

function sanitizeFileName(value) {
  return String(value || "")
    .replace(/[\\/:*?"<>|]/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
}

function normalizeUrl(url) {
  return String(url || "").trim().replace(/&amp;/gu, "&");
}

function isHttpUrl(url) {
  return /^https?:\/\//iu.test(String(url || ""));
}

function isProbablyVideoUrl(url) {
  return /\.(mp4|mov|m4v)(?:$|\?)/iu.test(url) || /mime_type=video/iu.test(url);
}

function hasNonEmptyArray(value) {
  return Array.isArray(value) && value.length > 0;
}

function toNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function dedupe(values) {
  return Array.from(new Set(values));
}

function debounce(fn, wait) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;")
    .replace(/"/gu, "&quot;")
    .replace(/'/gu, "&#39;");
}
