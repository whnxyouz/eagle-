const COLLECTOR_MESSAGE_ACTION = "haocai_collect_current";
const SETTINGS_ACCORDION_KEY = "haocai_settings_accordion_open";
const COLLECTOR_BRIDGE_VERSION = "2026.04.08.2";

const COLLECTOR_STORAGE_DEFAULTS = {
  eagleAuthorTag: false,
  eagleCreateFolder: false,
  eagleToken: "",
};

const COLLECTOR_PLATFORMS = [
  {
    key: "douyin",
    label: "抖音",
    hostPattern: /(^|\.)douyin\.com$/u,
    canRemoteParse: true,
  },
  {
    key: "rednote",
    label: "小红书",
    hostPattern: /(^|\.)xiaohongshu\.com$|(^|\.)xhslink\.com$/u,
    canRemoteParse: true,
  },
  {
    key: "jimeng",
    label: "即梦AI",
    hostPattern: /(^|\.)jianying\.com$/u,
    canRemoteParse: false,
  },
  {
    key: "twitter",
    label: "X / Twitter",
    hostPattern: /(^|\.)x\.com$|(^|\.)twitter\.com$/u,
    canRemoteParse: true,
  },
  {
    key: "bilibili",
    label: "B站",
    hostPattern: /(^|\.)bilibili\.com$|(^|\.)b23\.tv$/u,
    canRemoteParse: false,
  },
];

const collectorState = {
  activeTabId: null,
  activeUrl: "",
  parsed: null,
  selectedMediaUrls: [],
  previewObjectUrls: new Map(),
  listenersBound: false,
  lastAutoFilledUrl: "",
  urlInputMode: "auto",
};

const collectorDom = {};
let collectorRefreshTimer = null;
let collectorActiveUrlPollTimer = null;

bootstrapCollector();

function bootstrapCollector() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCollector, { once: true });
    return;
  }

  initCollector();
}

function initCollector() {
  collectorDom.card = document.getElementById("collectorCard");
  collectorDom.platformBadge = document.getElementById("collectorPlatformBadge");
  collectorDom.currentUrl = document.getElementById("collectorCurrentUrl");
  collectorDom.urlInput = document.getElementById("collectorUrlInput");
  collectorDom.useCurrentBtn = document.getElementById("collectorUseCurrentBtn");
  collectorDom.status = document.getElementById("collectorStatus");
  collectorDom.result = document.getElementById("collectorResult");
  collectorDom.emptyState = document.getElementById("collectorEmptyState");
  collectorDom.resultBody = document.getElementById("collectorResultBody");
  collectorDom.actions = document.getElementById("collectorActions");
  collectorDom.refreshBtn = document.getElementById("collectorRefreshBtn");
  collectorDom.parseBtn = document.getElementById("collectorParseBtn");
  collectorDom.downloadBtn = document.getElementById("collectorDownloadBtn");
  collectorDom.eagleBtn = document.getElementById("collectorEagleBtn");

  if (!collectorDom.card) {
    return;
  }

  setupSettingsAccordion();

  collectorDom.refreshBtn.addEventListener("click", () => {
    refreshActiveTab({ force: true, clearParsed: true, syncInput: true });
  });
  collectorDom.useCurrentBtn.addEventListener("click", async () => {
    await refreshActiveTab({ force: true, clearParsed: false, syncInput: true });
    syncInputWithActiveUrl(true);
    updateRequestedLinkPresentation();
  });
  collectorDom.urlInput.addEventListener("input", () => {
    updateCollectorUrlInputMode();
    updateRequestedLinkPresentation();
    clearCollectorResult();
  });
  collectorDom.resultBody.addEventListener("click", handleCollectorResultClick);
  collectorDom.resultBody.addEventListener("contextmenu", handleCollectorResultContextMenu);

  collectorDom.parseBtn.addEventListener("click", handleParseCurrentPage);
  collectorDom.downloadBtn.addEventListener("click", () => handleSaveParsedMedia("local"));
  collectorDom.eagleBtn.addEventListener("click", () => handleSaveParsedMedia("eagle"));

  bindCollectorTabListeners();
  startCollectorActiveUrlPolling();
  refreshActiveTab({ force: true, clearParsed: true, syncInput: true });
}

function setupSettingsAccordion() {
  const cards = [
    document.getElementById("cardLocal"),
    document.getElementById("cardEagle"),
    document.getElementById("cardFeishu"),
  ].filter(Boolean);

  if (!cards.length || document.getElementById("settingsAccordionCard")) {
    return;
  }

  const anchor = cards[0];
  const accordionCard = document.createElement("div");
  accordionCard.id = "settingsAccordionCard";
  accordionCard.className = "card settings-accordion-card";

  const header = document.createElement("div");
  header.className = "settings-accordion-header";
  header.innerHTML = `
    <div class="settings-accordion-title">
      <img src="icons/icon16.png" class="settings-accordion-icon" alt="设置">
      <span>保存设置</span>
    </div>
    <svg class="settings-accordion-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  `;

  const content = document.createElement("div");
  content.className = "settings-accordion-content";
  const stack = document.createElement("div");
  stack.className = "settings-stack";
  content.appendChild(stack);

  accordionCard.appendChild(header);
  accordionCard.appendChild(content);
  anchor.parentNode.insertBefore(accordionCard, anchor);

  cards.forEach((card) => {
    stack.appendChild(card);
  });

  const isOpen = window.localStorage.getItem(SETTINGS_ACCORDION_KEY) === "1";
  accordionCard.classList.toggle("is-open", isOpen);

  header.addEventListener("click", () => {
    const nextOpen = !accordionCard.classList.contains("is-open");
    accordionCard.classList.toggle("is-open", nextOpen);
    window.localStorage.setItem(SETTINGS_ACCORDION_KEY, nextOpen ? "1" : "0");
  });
}

function bindCollectorTabListeners() {
  if (collectorState.listenersBound || !chrome.tabs?.onActivated) {
    return;
  }

  chrome.tabs.onActivated.addListener(() => {
    scheduleCollectorRefresh();
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (
      collectorState.activeTabId &&
      tabId === collectorState.activeTabId &&
      (changeInfo.status === "complete" || typeof changeInfo.url === "string")
    ) {
      scheduleCollectorRefresh();
    }
  });

  collectorState.listenersBound = true;
}

function scheduleCollectorRefresh() {
  window.clearTimeout(collectorRefreshTimer);
  collectorRefreshTimer = window.setTimeout(() => {
    refreshActiveTab({ clearParsed: true });
  }, 180);
}

async function refreshActiveTab(options = {}) {
  const { force = false, clearParsed = false, syncInput = false } = options;

  try {
    const tab = await queryActiveTab();
    const livePageUrl = await resolveLivePageUrl(tab?.id ?? null, tab?.url || "");
    const nextUrl = livePageUrl || tab?.url || "";
    const changed =
      collectorState.activeTabId !== (tab?.id ?? null) ||
      collectorState.activeUrl !== nextUrl;

    collectorState.activeTabId = tab?.id ?? null;
    collectorState.activeUrl = nextUrl;
    collectorDom.currentUrl.textContent = nextUrl || "当前窗口没有可识别的网页链接";

    if (syncInput || force || shouldAutoFillInput()) {
      syncInputWithActiveUrl(force || syncInput);
    }

    updateRequestedLinkPresentation();

    if (force || changed || clearParsed) {
      clearCollectorResult();
    }
  } catch (error) {
    console.error("Failed to detect active tab:", error);
    collectorState.activeTabId = null;
    collectorState.activeUrl = "";
    collectorDom.currentUrl.textContent = "未能识别当前页面";
    updateRequestedLinkPresentation();
    clearCollectorResult();
    setCollectorStatus("未能读取当前页面，请先切回网页标签页后重试。", "error");
  }
}

function shouldAutoFillInput() {
  const inputUrl = collectorDom.urlInput.value.trim();
  if (!inputUrl) {
    return true;
  }

  return (
    collectorState.urlInputMode !== "manual" ||
    normalizeComparableUrl(inputUrl) === normalizeComparableUrl(collectorState.lastAutoFilledUrl)
  );
}

function syncInputWithActiveUrl(force = false) {
  if (!collectorState.activeUrl) {
    return;
  }

  if (!force && !shouldAutoFillInput()) {
    return;
  }

  collectorDom.urlInput.value = collectorState.activeUrl;
  collectorState.lastAutoFilledUrl = collectorState.activeUrl;
  collectorState.urlInputMode = "auto";
}

function updateCollectorUrlInputMode() {
  const inputUrl = normalizeComparableUrl(collectorDom.urlInput.value.trim());
  const autoFilledUrl = normalizeComparableUrl(collectorState.lastAutoFilledUrl);

  collectorState.urlInputMode =
    !inputUrl || (autoFilledUrl && inputUrl === autoFilledUrl) ? "auto" : "manual";
}

function updateRequestedLinkPresentation() {
  const requestedUrl = getRequestedUrl();
  const platform = inferPlatform(requestedUrl);

  collectorDom.platformBadge.textContent = platform.label || "未识别";
  collectorDom.platformBadge.classList.toggle(
    "unsupported",
    !platform.key,
  );

  const hasLink = Boolean(requestedUrl);
  collectorDom.parseBtn.disabled = !hasLink || !isSupportedPlatform(platform.key);

  if (!hasLink) {
    setCollectorStatus("请填入分享链接，或点“填入当前页”后再解析。");
    return;
  }

  if (!isSupportedPlatform(platform.key)) {
    setCollectorStatus("当前仅支持小红书、抖音、B站、即梦和 X / Twitter 链接解析。", "error");
    return;
  }

  if (platform.key === "jimeng" && !isUsingActiveCurrentUrl(requestedUrl)) {
    setCollectorStatus("即梦暂仅支持当前打开页面解析，不支持手动分享链接远程解析。");
    return;
  }

  if (platform.key === "douyin") {
    if (isUsingActiveCurrentUrl(requestedUrl)) {
      setCollectorStatus("抖音将优先读取当前页面正在查看的作品，失败后再按链接远程解析。");
      return;
    }

    setCollectorStatus("抖音将优先按分享链接远程解析，避免网页界面识别失败。");
    return;
  }

  if (platform.key === "bilibili") {
    if (isUsingActiveCurrentUrl(requestedUrl)) {
      setCollectorStatus("B站仅支持当前打开的视频页解析，将直接读取当前页面数据和登录态。");
      return;
    }

    setCollectorStatus("B站为避免 412 风控，仅支持当前打开的视频页解析；请先打开视频页再点“填入当前页”。");
    return;
  }

  if (isUsingActiveCurrentUrl(requestedUrl)) {
    setCollectorStatus("当前将优先读取当前页面真实导入内容。");
    return;
  }

  setCollectorStatus("当前将按填写链接远程解析内容、图片和视频。");
}

function getRequestedUrl() {
  const raw = collectorDom.urlInput.value.trim() || collectorState.activeUrl || "";
  return normalizeInputUrl(raw);
}

function isUsingActiveCurrentUrl(url) {
  return (
    Boolean(url) &&
    Boolean(collectorState.activeUrl) &&
    normalizeComparableUrl(url) === normalizeComparableUrl(collectorState.activeUrl)
  );
}

function clearCollectorResult() {
  revokeCollectorPreviewObjectUrls();
  collectorState.parsed = null;
  collectorState.selectedMediaUrls = [];
  collectorDom.result.classList.add("empty");
  collectorDom.emptyState.hidden = false;
  collectorDom.resultBody.hidden = true;
  collectorDom.resultBody.innerHTML = "";
  collectorDom.actions.hidden = true;
  collectorDom.downloadBtn.disabled = true;
  collectorDom.eagleBtn.disabled = true;
  collectorDom.downloadBtn.textContent = "下载全部";
  collectorDom.eagleBtn.textContent = "保存到 Eagle";
}

async function handleParseCurrentPage() {
  await refreshActiveTab({
    force: true,
    clearParsed: false,
    syncInput: shouldAutoFillInput(),
  });

  if (shouldAutoFillInput()) {
    syncInputWithActiveUrl(true);
    updateRequestedLinkPresentation();
  }

  const requestedUrl = getRequestedUrl();
  const platform = inferPlatform(requestedUrl);

  if (!requestedUrl) {
    setCollectorStatus("请先填入解析链接。", "error");
    return;
  }

  if (!isSupportedPlatform(platform.key)) {
    setCollectorStatus("当前链接暂不支持解析。", "error");
    return;
  }

  setCollectorButtonsBusy(true, "解析中...");
  setCollectorStatus("正在解析链接内容，请稍候。");

  try {
    const settings = await getCollectorSettings();
    const parsed = await resolvePreviewForUrl(requestedUrl, platform, settings);
    collectorState.parsed = normalizeParsedResult(parsed);
    renderCollectorResult(collectorState.parsed);
    setCollectorStatus("解析完成，下面展示的是将被下载或导入 Eagle 的内容。", "success");
  } catch (error) {
    console.error("Collector parse failed:", error);
    clearCollectorResult();
    setCollectorStatus(
      error.message || "解析失败，请确认链接有效并稍后重试。",
      "error",
    );
  } finally {
    setCollectorButtonsBusy(false);
  }
}

async function resolvePreviewForUrl(requestedUrl, platform, settings) {
  if (platform.key === "bilibili") {
    if (!collectorState.activeTabId || !isUsingActiveCurrentUrl(requestedUrl)) {
      throw new Error("B站仅支持当前打开的视频页解析，请先打开视频页并点“填入当前页”。");
    }

    return fetchBilibiliPreviewFromActiveTab(collectorState.activeTabId, settings);
  }

  if (shouldUseTabPreview(requestedUrl, platform.key)) {
    try {
      return await requestCurrentImportPreview(collectorState.activeTabId);
    } catch (error) {
      if (!platform.canRemoteParse) {
        throw error;
      }
    }
  }

  if (!platform.canRemoteParse) {
    throw new Error("当前链接不支持远程解析，请先打开对应详情页再解析。");
  }

  switch (platform.key) {
    case "douyin":
      return fetchDouyinPreview(requestedUrl, settings);
    case "rednote":
      return fetchRednotePreview(requestedUrl, settings);
    case "twitter":
      return fetchTwitterPreview(requestedUrl, settings);
    case "bilibili":
      return fetchBilibiliPreview(requestedUrl, settings);
    default:
      throw new Error("当前链接暂不支持远程解析。");
  }
}

function shouldUseTabPreview(requestedUrl, platformKey) {
  if (!collectorState.activeTabId || !isUsingActiveCurrentUrl(requestedUrl)) {
    return false;
  }

  return ["douyin", "rednote", "jimeng"].includes(platformKey);
}

async function handleSaveParsedMedia(mode) {
  if (!collectorState.parsed || !collectorState.parsed.mediaUrls?.length) {
    setCollectorStatus("当前没有可保存的媒体内容，请先完成解析。", "error");
    return;
  }

  const selectedMediaUrls = getSelectedCollectorMediaUrls();
  if (!selectedMediaUrls.length) {
    setCollectorStatus("请至少保留一个已选中的图片或视频。", "error");
    return;
  }

  const isEagle = mode === "eagle";
  const originalLabel = isEagle ? "保存到 Eagle" : "下载所选";
  const targetButton = isEagle ? collectorDom.eagleBtn : collectorDom.downloadBtn;

  setActionButtonState(targetButton, isEagle ? "导入中..." : "提交中...", true);

  try {
    const settings = await getCollectorSettings();
    if (isEagle && !settings.eagleToken) {
      throw new Error("请先在插件设置中配置 Eagle Token。");
    }

    await sendRuntimeMessage({
      action: "download_images",
      images: selectedMediaUrls,
      mode,
      importMode: collectorState.parsed.importMode || "direct",
      metadata: {
        ...collectorState.parsed.metadata,
      },
    });

    setCollectorStatus(
      isEagle
        ? `已提交 ${selectedMediaUrls.length} 个选中资源到 Eagle 导入队列。`
        : `已提交 ${selectedMediaUrls.length} 个选中资源到浏览器下载队列。`,
      "success",
    );
    setActionButtonState(targetButton, "已提交", false);
    window.setTimeout(() => {
      setActionButtonState(targetButton, originalLabel, false);
    }, 1200);
  } catch (error) {
    console.error("Save parsed media failed:", error);
    setCollectorStatus(error.message || "保存失败，请稍后重试。", "error");
    setActionButtonState(targetButton, "失败", false);
    window.setTimeout(() => {
      setActionButtonState(targetButton, originalLabel, false);
    }, 1200);
  }
}

function renderCollectorResult(parsed) {
  collectorState.selectedMediaUrls = [...parsed.mediaUrls];

  const imageCount = parsed.images.length;
  const videoCount = parsed.videos.length;
  const selectedCount = collectorState.selectedMediaUrls.length;
  const tagHtml = parsed.metadata.tags.length
    ? parsed.metadata.tags
        .map((tag) => {
          const rendered = String(tag || "").startsWith("@") ? tag : `#${tag}`;
          return `<span class="collector-tag">${escapeHtml(rendered)}</span>`;
        })
        .join("")
    : '<span class="collector-tag">#' + escapeHtml(parsed.platform) + "</span>";

  const mediaItems = [
    ...parsed.videos.map((url, index) => renderMediaItem(url, "视频", index, true)),
    ...parsed.images.map((url, index) => renderMediaItem(url, "图片", index, false)),
  ].join("");

  const statsLine = buildStatsLine(parsed.stats);
  const contentText = escapeHtml(
    parsed.metadata.description || parsed.content || parsed.title || "未识别到备注内容",
  );

  collectorDom.result.classList.remove("empty");
  collectorDom.emptyState.hidden = true;
  collectorDom.resultBody.hidden = false;
  collectorDom.resultBody.innerHTML = `
    <div class="collector-section">
      <div class="collector-media-summary">
        <span>已选 ${selectedCount} / ${parsed.mediaUrls.length}</span>
        <span>图片 ${imageCount} 张</span>
        <span>视频 ${videoCount} 条</span>
        <span>${escapeHtml(statsLine)}</span>
      </div>
      <div class="collector-media-grid">${mediaItems}</div>
    </div>

    <div class="collector-meta-grid">
      <div class="collector-meta-item">
        <span class="collector-meta-label">平台</span>
        <span class="collector-meta-value">${escapeHtml(parsed.platform)}</span>
      </div>
      <div class="collector-meta-item">
        <span class="collector-meta-label">作者</span>
        <span class="collector-meta-value">${escapeHtml(parsed.author || "未识别")}</span>
      </div>
      <div class="collector-meta-item">
        <span class="collector-meta-label">内容类型</span>
        <span class="collector-meta-value">${escapeHtml(parsed.noteType || "未识别")}</span>
      </div>
      <div class="collector-meta-item">
        <span class="collector-meta-label">发布时间</span>
        <span class="collector-meta-value">${escapeHtml(parsed.publishedAt || "未识别")}</span>
      </div>
    </div>

    <div class="collector-section">
      <div class="collector-section-title">Eagle 标题</div>
      <p class="collector-content-text">${escapeHtml(parsed.metadata.title || parsed.title || "未识别标题")}</p>
    </div>

    <div class="collector-section">
      <div class="collector-section-title">Eagle 备注</div>
      <p class="collector-content-text">${contentText}</p>
    </div>

    <div class="collector-section">
      <div class="collector-section-title">Eagle 标签</div>
      <div class="collector-tag-list">${tagHtml}</div>
    </div>
  `;

  collectorDom.actions.hidden = false;
  collectorDom.downloadBtn.disabled = false;
  collectorDom.eagleBtn.disabled = false;
  collectorDom.downloadBtn.textContent = "下载所选";
  collectorDom.eagleBtn.textContent = "保存到 Eagle";
  syncCollectorMediaSelection();
  hydrateCollectorMediaPreviews();
}

function renderMediaItem(url, kind, index, isVideo) {
  const safeUrl = escapeHtml(url);
  const label = `${kind} ${index + 1}`;
  const previewHtml =
    isVideo
      ? `<video class="collector-media-asset" data-media-url="${safeUrl}" muted playsinline preload="metadata"></video>`
      : `<img class="collector-media-asset" data-media-url="${safeUrl}" alt="${escapeHtml(label)}" loading="lazy">`;

  return `
    <div class="collector-media-item is-selected" data-media-url="${safeUrl}">
      <button
        class="collector-media-preview"
        type="button"
        data-media-url="${safeUrl}"
        aria-pressed="true"
        title="左键切换选中，右键打开原文件"
      >
        ${previewHtml}
        <span class="collector-media-kind">${escapeHtml(kind)}</span>
        <span class="collector-media-check" aria-hidden="true">已选</span>
      </button>
    </div>
  `;
}

function handleCollectorResultClick(event) {
  const toggleTarget = event.target.closest(".collector-media-preview");
  if (!toggleTarget) {
    return;
  }

  const mediaUrl = safeDecodeURIComponent(toggleTarget.dataset.mediaUrl || "");
  if (!mediaUrl || !collectorState.parsed) {
    return;
  }

  event.preventDefault();
  toggleCollectorMediaSelection(mediaUrl);
}

function handleCollectorResultContextMenu(event) {
  const previewTarget = event.target.closest(".collector-media-preview");
  if (!previewTarget) {
    return;
  }

  const mediaUrl = safeDecodeURIComponent(previewTarget.dataset.mediaUrl || "");
  if (!mediaUrl) {
    return;
  }

  event.preventDefault();

  if (chrome.tabs?.create) {
    chrome.tabs.create({ url: mediaUrl });
    return;
  }

  window.open(mediaUrl, "_blank", "noopener,noreferrer");
}

function toggleCollectorMediaSelection(mediaUrl) {
  const selected = new Set(getSelectedCollectorMediaUrls());

  if (selected.has(mediaUrl)) {
    selected.delete(mediaUrl);
  } else {
    selected.add(mediaUrl);
  }

  collectorState.selectedMediaUrls = collectorState.parsed.mediaUrls.filter((url) =>
    selected.has(url),
  );
  syncCollectorMediaSelection();
}

function getSelectedCollectorMediaUrls() {
  if (!collectorState.parsed?.mediaUrls?.length) {
    return [];
  }

  const selected = new Set(
    Array.isArray(collectorState.selectedMediaUrls)
      ? collectorState.selectedMediaUrls
      : [],
  );

  return collectorState.parsed.mediaUrls.filter((url) => selected.has(url));
}

function syncCollectorMediaSelection() {
  const selectedSet = new Set(getSelectedCollectorMediaUrls());
  const selectedCount = selectedSet.size;

  Array.from(
    collectorDom.resultBody.querySelectorAll(".collector-media-item[data-media-url]"),
  ).forEach((item) => {
    const mediaUrl = safeDecodeURIComponent(item.dataset.mediaUrl || "");
    const isSelected = selectedSet.has(mediaUrl);
    item.classList.toggle("is-selected", isSelected);

    const toggle = item.querySelector(".collector-media-preview");
    const check = item.querySelector(".collector-media-check");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isSelected));
    }
    if (check) {
      check.textContent = isSelected ? "已选" : "已取消";
    }
  });

  const summary = collectorDom.resultBody.querySelector(".collector-media-summary");
  if (summary?.firstElementChild && collectorState.parsed) {
    summary.firstElementChild.textContent = `已选 ${selectedCount} / ${collectorState.parsed.mediaUrls.length}`;
  }

  collectorDom.downloadBtn.disabled = selectedCount === 0;
  collectorDom.eagleBtn.disabled = selectedCount === 0;
}

async function hydrateCollectorMediaPreviews() {
  const assets = Array.from(
    collectorDom.resultBody.querySelectorAll(".collector-media-asset[data-media-url]"),
  );

  for (const asset of assets) {
    const mediaUrl = safeDecodeURIComponent(asset.dataset.mediaUrl || "");
    if (!mediaUrl) {
      continue;
    }

    if (asset.tagName === "VIDEO") {
      asset.src = mediaUrl;
      continue;
    }

    if (collectorState.previewObjectUrls.has(mediaUrl)) {
      asset.src = collectorState.previewObjectUrls.get(mediaUrl);
      continue;
    }

    try {
      const response = await fetch(mediaUrl, { redirect: "follow" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      collectorState.previewObjectUrls.set(mediaUrl, objectUrl);
      asset.src = objectUrl;
    } catch (_error) {
      asset.src = mediaUrl;
    }
  }
}

function revokeCollectorPreviewObjectUrls() {
  if (!(collectorState.previewObjectUrls instanceof Map)) {
    collectorState.previewObjectUrls = new Map();
    return;
  }

  collectorState.previewObjectUrls.forEach((objectUrl) => {
    try {
      URL.revokeObjectURL(objectUrl);
    } catch (_error) {
      // Ignore URL cleanup failures.
    }
  });

  collectorState.previewObjectUrls.clear();
}

function buildStatsLine(stats = {}) {
  const parts = [];

  if (toFiniteNumber(stats.diggCount)) {
    parts.push(`赞 ${toFiniteNumber(stats.diggCount)}`);
  }
  if (toFiniteNumber(stats.commentCount)) {
    parts.push(`评 ${toFiniteNumber(stats.commentCount)}`);
  }
  if (toFiniteNumber(stats.collectCount)) {
    parts.push(`藏 ${toFiniteNumber(stats.collectCount)}`);
  }
  if (toFiniteNumber(stats.shareCount)) {
    parts.push(`转 ${toFiniteNumber(stats.shareCount)}`);
  }

  return parts.join(" / ") || "已列出全部媒体";
}

function setCollectorStatus(message, type = "info") {
  collectorDom.status.textContent = message;
  collectorDom.status.classList.toggle("is-error", type === "error");
  collectorDom.status.classList.toggle("is-success", type === "success");
}

function setCollectorButtonsBusy(isBusy, label = "一键解析") {
  collectorDom.parseBtn.disabled = isBusy || !isSupportedPlatform(inferPlatform(getRequestedUrl()).key);
  collectorDom.refreshBtn.disabled = isBusy;
  collectorDom.useCurrentBtn.disabled = isBusy;
  collectorDom.urlInput.disabled = isBusy;
  collectorDom.parseBtn.textContent = isBusy ? label : "一键解析";
}

function setActionButtonState(button, label, disabled) {
  button.textContent = label;
  button.disabled = disabled;
}

async function queryActiveTab() {
  const tabs = await new Promise((resolve) => {
    chrome.tabs.query({ active: true, lastFocusedWindow: true }, resolve);
  });

  return tabs[0] || null;
}

async function resolveLivePageUrl(tabId, fallbackUrl = "") {
  if (!tabId || !chrome.scripting?.executeScript) {
    return fallbackUrl;
  }

  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => window.location.href,
    });
    const liveUrl = Array.isArray(results) ? results[0]?.result || "" : "";
    return typeof liveUrl === "string" && liveUrl.trim() ? liveUrl : fallbackUrl;
  } catch (_error) {
    return fallbackUrl;
  }
}

function startCollectorActiveUrlPolling() {
  if (collectorActiveUrlPollTimer) {
    return;
  }

  collectorActiveUrlPollTimer = window.setInterval(() => {
    refreshActiveTab().catch((error) => {
      console.warn("Collector active URL polling failed:", error);
    });
  }, 1200);
}

async function requestCurrentImportPreview(tabId) {
  await ensureCollectorScriptsInjected(tabId);

  const response = await new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(
      tabId,
      { action: COLLECTOR_MESSAGE_ACTION },
      (result) => {
        const runtimeError = chrome.runtime.lastError;

        if (runtimeError) {
          if (/Receiving end does not exist/iu.test(runtimeError.message || "")) {
            reject(new Error("当前网页尚未注入最新解析脚本，请先刷新当前网页后再试。"));
            return;
          }

          reject(new Error(runtimeError.message));
          return;
        }

        resolve(result);
      },
    );
  });

  if (!response?.success) {
    throw new Error(response?.error || "当前页面解析失败。");
  }

  return response.data;
}

async function ensureCollectorScriptsInjected(tabId) {
  const platformKey = inferPlatform(collectorState.activeUrl).key;
  const files = getCollectorInjectionFiles(platformKey);

  if (!tabId || !files.length || !chrome.scripting?.executeScript) {
    return;
  }

  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => window.__haocaiCollectorBridgeVersion || "",
    });
    const version = Array.isArray(results) ? results[0]?.result || "" : "";
    if (version === COLLECTOR_BRIDGE_VERSION) {
      return;
    }
  } catch (_error) {
    // Ignore version probing failures and attempt reinjection below.
  }

  await chrome.scripting.executeScript({
    target: { tabId },
    files,
  });
}

function getCollectorInjectionFiles(platformKey) {
  switch (platformKey) {
    case "douyin":
      return ["content/js/douyin.js", "content/js/collector-bridge.js"];
    case "rednote":
      return ["content/js/rednote.js", "content/js/collector-bridge.js"];
    case "jimeng":
      return ["content/js/jimeng.js", "content/js/collector-bridge.js"];
    default:
      return [];
  }
}

async function getCollectorSettings() {
  return new Promise((resolve) => {
    chrome.storage.local.get(COLLECTOR_STORAGE_DEFAULTS, (stored) => {
      resolve({ ...COLLECTOR_STORAGE_DEFAULTS, ...stored });
    });
  });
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

async function fetchDouyinPreview(url, settings) {
  const primaryAttempt = await fetchResolvedHtml(url);
  let targetAwemeId =
    extractDouyinAwemeId(primaryAttempt.finalUrl) || extractDouyinAwemeId(url);
  let selectedAttempt = buildDouyinPreviewAttempt(
    primaryAttempt.html,
    primaryAttempt.finalUrl,
    targetAwemeId,
  );

  if ((!selectedAttempt.exactMatch || !selectedAttempt.hasMedia) && targetAwemeId) {
    for (const candidateUrl of buildDouyinDetailUrlCandidates(targetAwemeId, [
      url,
      primaryAttempt.finalUrl,
    ])) {
      if (
        normalizeComparableUrl(candidateUrl) ===
        normalizeComparableUrl(selectedAttempt.finalUrl)
      ) {
        continue;
      }

      try {
        const candidateAttempt = await fetchResolvedHtml(candidateUrl);
        const candidateTargetAwemeId =
          extractDouyinAwemeId(candidateAttempt.finalUrl) || targetAwemeId;
        const normalizedAttempt = buildDouyinPreviewAttempt(
          candidateAttempt.html,
          candidateAttempt.finalUrl,
          candidateTargetAwemeId,
        );

        if (normalizedAttempt.exactMatch) {
          selectedAttempt = normalizedAttempt;
          targetAwemeId = candidateTargetAwemeId;
          break;
        }

        if (!selectedAttempt.hasMedia && normalizedAttempt.hasMedia) {
          selectedAttempt = normalizedAttempt;
          targetAwemeId = candidateTargetAwemeId;
        }
      } catch (_error) {
        // Ignore candidate fetch failures and continue with the best attempt.
      }
    }
  }

  if (targetAwemeId && !selectedAttempt.exactMatch) {
    throw new Error("未能匹配到当前抖音作品，请复制该作品分享链接后重试。");
  }

  const normalized = selectedAttempt.normalized;
  const htmlVideos = selectedAttempt.exactMatch ? selectedAttempt.htmlVideos : [];
  const htmlImages = selectedAttempt.exactMatch ? selectedAttempt.htmlImages : [];
  const title = firstText(
    normalized?.title,
    extractMetaContentFromHtml(selectedAttempt.html, "property", "og:title"),
    extractTagTextFromHtml(selectedAttempt.html, "title").replace(/\s*-\s*抖音$/u, ""),
    "抖音作品",
  );
  const description = firstText(
    normalized?.content,
    extractMetaContentFromHtml(selectedAttempt.html, "name", "description"),
    title,
  );
  const author = firstText(
    normalized?.author,
    matchText(selectedAttempt.html, /"nickname":"([^"]+)"/u),
    "",
  );
  const videos = dedupeUrls([...(normalized?.videos || []), ...htmlVideos]);
  const images = dedupeUrls(
    [...(normalized?.images || []), ...(videos.length ? [] : htmlImages)].filter(Boolean),
  );

  if (!videos.length && !images.length) {
    throw new Error("未识别到可解析的抖音图片或视频。");
  }

  const eagleTitle = author ? `${author}-${sanitizeText(title).slice(0, 72)}` : sanitizeText(title);
  const tags = dedupeValues([
    ...(normalized?.tags || []),
    ...extractHashtags(description),
    "抖音",
  ]);

  if (settings.eagleAuthorTag && author) {
    tags.push(`@${author}`);
  }

  return buildParsedPayload({
    platform: "抖音",
    platformKey: "douyin",
    author,
    noteType: videos.length ? "视频" : "图文",
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: normalized?.publishedAt || "",
    stats: normalized?.stats || {},
    url: selectedAttempt.finalUrl,
    videos,
    images,
    importMode: settings.eagleCreateFolder ? "folder" : "direct",
  });
}

async function fetchRednotePreview(url, settings) {
  const { html, finalUrl } = await fetchResolvedHtml(url);
  const cleanHtml = cleanupEncodedText(html);
  const title = firstText(
    extractMetaContentFromHtml(html, "property", "og:title"),
    extractMetaContentFromHtml(html, "name", "description"),
    extractTagTextFromHtml(html, "title").replace(/\s*-\s*小红书.*$/u, ""),
    "小红书笔记",
  );
  const description = firstText(
    extractMetaContentFromHtml(html, "name", "description"),
    extractMetaContentFromHtml(html, "property", "og:description"),
    matchText(html, /"desc":"([^"]+)"/u),
    title,
  );
  const author = firstText(
    matchText(html, /"nickname":"([^"]+)"/u),
    matchText(html, /"userName":"([^"]+)"/u),
    "",
  );
  const videos = collectMatchedUrls(cleanHtml, [
    /https?:\/\/[^\s"'<>]+master[^"'<>]*\.mp4[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]+\.mp4[^\s"'<>]*/giu,
  ]);
  const images = dedupeUrls(
    [
      ...collectMetaMatches(html, "property", "og:image"),
      ...collectMatchedUrls(cleanHtml, [
        /https?:\/\/[^\s"'<>]*xhscdn\.com[^\s"'<>]*/giu,
      ]),
    ].filter(
      (item) => !/avatar|icon|logo|apple-touch|favicon/iu.test(item) && !isVideoUrl(item),
    ),
  );

  if (!videos.length && !images.length) {
    throw new Error("未识别到可解析的小红书图片或视频。");
  }

  const eagleTitle = author ? `${sanitizeText(title)}-${author}` : sanitizeText(title);
  const tags = dedupeValues([...extractHashtags(description), "小红书"]);
  if (settings.eagleAuthorTag && author) {
    tags.push(`@${author}`);
  }

  return buildParsedPayload({
    platform: "小红书",
    platformKey: "rednote",
    author,
    noteType: videos.length ? "视频" : "图文",
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: firstText(
      matchText(html, /"publishTime":"([^"]+)"/u),
      matchText(html, /"time":"([^"]+)"/u),
      "",
    ),
    stats: {
      diggCount: extractCountFromHtml(html, "likedCount"),
      commentCount: extractCountFromHtml(html, "commentCount"),
      collectCount: extractCountFromHtml(html, "collectedCount"),
      shareCount: extractCountFromHtml(html, "shareCount"),
    },
    url: finalUrl,
    videos,
    images,
    importMode: settings.eagleCreateFolder ? "folder" : "direct",
  });
}

async function fetchTwitterPreview(url, settings) {
  const normalizedUrl = normalizeInputUrl(url);
  const statusId = extractTweetId(normalizedUrl);

  if (!statusId) {
    throw new Error("请填写完整的 X / Twitter 推文链接。");
  }

  const tweet = await fetchJson(
    `https://cdn.syndication.twimg.com/tweet-result?id=${statusId}&token=token`,
  );
  const author = firstText(tweet.user?.name, tweet.user?.screen_name, "X 用户");
  const authorTag = tweet.user?.screen_name ? `@${tweet.user.screen_name}` : "";
  const content = firstText(tweet.text, "");
  const tags = dedupeValues([
    ...(Array.isArray(tweet.entities?.hashtags)
      ? tweet.entities.hashtags.map((item) => item.text || "")
      : []),
    "X",
    "Twitter",
  ]);

  if (settings.eagleAuthorTag && authorTag) {
    tags.push(authorTag);
  }

  const mediaDetails = Array.isArray(tweet.mediaDetails) ? tweet.mediaDetails : [];
  const photos = Array.isArray(tweet.photos) ? tweet.photos : [];
  const images = dedupeUrls([
    ...mediaDetails
      .filter((item) => item?.type === "photo")
      .map((item) => item.media_url_https || item.media_url || ""),
    ...photos.map((item) => item.url || item.expanded_url || ""),
  ]);
  const videos = dedupeUrls(
    mediaDetails.flatMap((item) => extractTwitterVideoUrls(item)),
  );

  if (!videos.length && !images.length) {
    throw new Error("当前推文未识别到可解析的图片或视频。");
  }

  const textTitle = sanitizeText(content).slice(0, 72);
  const eagleTitle = textTitle ? `${author}-${textTitle}` : `${author}-推文`;

  return buildParsedPayload({
    platform: "X / Twitter",
    platformKey: "twitter",
    author,
    noteType: videos.length ? "视频" : "图文",
    title: eagleTitle,
    content,
    tags,
    publishedAt: formatTwitterDate(tweet.created_at),
    stats: {
      diggCount: tweet.favorite_count || 0,
      commentCount: tweet.conversation_count || 0,
      collectCount: 0,
      shareCount: tweet.retweet_count || 0,
    },
    url: normalizedUrl,
    videos,
    images,
    importMode: settings.eagleCreateFolder ? "folder" : "direct",
  });
}

async function fetchBilibiliPreview(url, settings) {
  let response;
  try {
    response = await fetchResolvedHtml(url);
  } catch (error) {
    throw normalizeBilibiliFetchError(error);
  }

  const { html, finalUrl } = response;
  return buildBilibiliPreviewFromArtifacts({
    html,
    finalUrl,
    settings,
    allowRemoteApis: true,
  });
}

async function fetchBilibiliPreviewFromActiveTab(tabId, settings) {
  const artifacts = await getBilibiliPageArtifactsFromActiveTab(tabId);
  if (!artifacts?.html || !artifacts?.finalUrl) {
    throw new Error("当前 B站页面解析器未就绪，请刷新页面后重试。");
  }

  return buildBilibiliPreviewFromArtifacts({
    html: artifacts.html,
    finalUrl: artifacts.finalUrl,
    settings,
    preferredInitialState: artifacts.initialState || null,
    preferredPlayData: artifacts.playData || null,
    preferredCurrentVideoUrl: artifacts.currentVideoUrl || "",
    allowRemoteApis: false,
  });
}

async function buildBilibiliPreviewFromArtifacts({
  html,
  finalUrl,
  settings,
  preferredInitialState = null,
  preferredPlayData = null,
  preferredCurrentVideoUrl = "",
  allowRemoteApis = true,
}) {
  const initialState = preferredInitialState || parseBilibiliInitialStateFromHtml(html);
  const htmlPlayinfo = parseBilibiliPlayinfoFromHtml(html);
  const htmlVideoData = extractBilibiliVideoData(initialState);
  const pageNumber = extractBilibiliPageNumber(finalUrl) || 1;
  let bvid = firstText(
    htmlVideoData?.bvid,
    extractBilibiliBvid(finalUrl),
  );
  let aid = firstText(
    htmlVideoData?.aid ? String(htmlVideoData.aid) : "",
    extractBilibiliAid(finalUrl),
  );

  if (!bvid && !aid) {
    throw new Error("请填写完整的 B站视频链接。");
  }

  let viewData = htmlVideoData;
  if (allowRemoteApis) {
    try {
      const viewResponse = await fetchJson(buildBilibiliViewApiUrl({ bvid, aid }));
      if (viewResponse?.data) {
        viewData = viewResponse.data;
      }
    } catch (error) {
      throw normalizeBilibiliFetchError(error);
    }
  }

  bvid = firstText(viewData?.bvid, bvid);
  aid = firstText(viewData?.aid ? String(viewData.aid) : "", aid);

  const cid = resolveBilibiliCid(viewData, pageNumber) || htmlVideoData?.cid || initialState?.cid || "";
  if (!cid) {
    throw new Error("未识别到当前 B站视频分 P 信息。");
  }

  let playData = preferredPlayData || htmlPlayinfo?.data || null;
  if (allowRemoteApis) {
    try {
      const playResponse = await fetchJson(buildBilibiliPlayurlApiUrl({ bvid, aid, cid }));
      if (playResponse?.data) {
        playData = playResponse.data;
      }
    } catch (error) {
      throw normalizeBilibiliFetchError(error);
    }
  }

  const videos = extractBilibiliProgressiveUrls(playData);
  if (!videos.length) {
    const dashFallback = pickBestBilibiliDashVideoUrl(playData?.dash);
    if (dashFallback) {
      videos.push(dashFallback);
    }
  }

  if (!videos.length && preferredCurrentVideoUrl) {
    videos.push(preferredCurrentVideoUrl);
  }

  if (!videos.length) {
    throw new Error("未识别到可直接下载的 B站视频地址。");
  }

  const author = firstText(
    viewData?.owner?.name,
    htmlVideoData?.owner?.name,
    "B站用户",
  );
  const title = firstText(
    viewData?.title,
    htmlVideoData?.title,
    extractTagTextFromHtml(html, "title").replace(/\s*[_-]\s*哔哩哔哩.*$/u, ""),
    "B站视频",
  );
  const description = firstText(
    viewData?.desc,
    htmlVideoData?.desc,
    title,
  );
  const tags = dedupeValues([
    firstText(viewData?.tname, htmlVideoData?.tname, ""),
    ...extractHashtags(description),
    "B站",
    "哔哩哔哩",
  ]);

  if (settings.eagleAuthorTag && author) {
    tags.push(`@${author}`);
  }

  const safeTitle = sanitizeText(title).slice(0, 72) || "B站视频";
  const eagleTitle = author ? `${author}-${safeTitle}` : safeTitle;

  return buildParsedPayload({
    platform: "B站",
    platformKey: "bilibili",
    author,
    noteType: "视频",
    title: eagleTitle,
    content: description,
    tags,
    publishedAt: formatTimestamp(viewData?.pubdate || htmlVideoData?.pubdate || 0),
    stats: {
      diggCount: viewData?.stat?.like ?? htmlVideoData?.stat?.like ?? 0,
      commentCount: viewData?.stat?.reply ?? htmlVideoData?.stat?.reply ?? 0,
      collectCount: viewData?.stat?.favorite ?? htmlVideoData?.stat?.favorite ?? 0,
      shareCount: viewData?.stat?.share ?? htmlVideoData?.stat?.share ?? 0,
    },
    url: normalizeInputUrl(finalUrl),
    videos,
    images: [],
    importMode: settings.eagleCreateFolder ? "folder" : "direct",
  });
}

function buildParsedPayload(input) {
  const videos = dedupeUrls(input.videos || []);
  const images = dedupeUrls(input.images || []);
  const mediaUrls = dedupeUrls([...videos, ...images]);

  return {
    platform: input.platform,
    platformKey: input.platformKey,
    author: input.author || "",
    noteType: input.noteType || (videos.length ? "视频" : "图文"),
    title: input.title || "",
    content: input.content || "",
    tags: dedupeValues(input.tags || []),
    publishedAt: input.publishedAt || "",
    stats: input.stats || {},
    url: input.url,
    videos,
    images,
    mediaUrls,
    importMode: input.importMode || "direct",
    metadata: {
      title: input.title || "",
      description: input.content || "",
      tags: dedupeValues(input.tags || []),
      url: input.url,
      website: input.url,
    },
  };
}

function normalizeParsedResult(data) {
  const mediaUrls = dedupeUrls(data?.mediaUrls || []);
  const videos = dedupeUrls(data?.videos || mediaUrls.filter(isVideoUrl));
  const images = dedupeUrls(data?.images || mediaUrls.filter((url) => !isVideoUrl(url)));

  if (!mediaUrls.length) {
    throw new Error("当前页面没有可保存的图片或视频。");
  }

  return {
    platform: data.platform || inferPlatform(data.url || "").label || "未识别",
    platformKey: data.platformKey || inferPlatform(data.url || "").key || "",
    url: data.url || getRequestedUrl(),
    title: data.title || data.metadata?.title || "未命名内容",
    author: data.author || "",
    content: data.content || data.metadata?.description || "",
    noteType: data.noteType || (videos.length ? "视频" : "图文"),
    tags: dedupeValues(
      (Array.isArray(data.tags) ? data.tags : [])
        .map((tag) => String(tag || "").replace(/^#/, "").trim())
        .filter(Boolean),
    ),
    images,
    videos,
    mediaUrls,
    publishedAt: data.publishedAt || "",
    stats: data.stats || {},
    metadata: {
      title: data.metadata?.title || data.title || "未命名内容",
      description: data.metadata?.description || data.content || "",
      tags: dedupeValues(
        (Array.isArray(data.metadata?.tags) ? data.metadata.tags : data.tags || [])
          .map((tag) => String(tag || "").replace(/^#/, "").trim())
          .filter(Boolean),
      ),
      url: data.metadata?.url || data.url || getRequestedUrl(),
      website: data.metadata?.website || data.url || getRequestedUrl(),
    },
    importMode: data.importMode || "direct",
  };
}

async function fetchResolvedHtml(url) {
  const response = await fetch(url, {
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error(`请求链接失败：${response.status}`);
  }

  return {
    html: await response.text(),
    finalUrl: response.url || url,
  };
}

async function fetchJson(url) {
  const response = await fetch(url, {
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error(`请求数据失败：${response.status}`);
  }

  return response.json();
}

async function getBilibiliPageArtifactsFromActiveTab(tabId) {
  if (!tabId || !chrome.scripting?.executeScript) {
    throw new Error("请先打开 B站视频详情页后再解析。");
  }

  const execute = async (world) => {
    return chrome.scripting.executeScript({
      target: { tabId },
      ...(world ? { world } : {}),
      func: async () => {
        const html = document.documentElement.outerHTML;
        const finalUrl = location.href;
        const currentVideoElement = Array.from(document.querySelectorAll("video")).find((node) => {
          const rect = typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect() : null;
          return Boolean(node.currentSrc || node.src || node.querySelector("source")?.src) && (!rect || (rect.width > 120 && rect.height > 120));
        }) || document.querySelector("video");
        const currentVideoUrl =
          String(
            currentVideoElement?.querySelector("source")?.src ||
              currentVideoElement?.currentSrc ||
              currentVideoElement?.src ||
              "",
          ).trim();

        const parseInlineJson = (pattern) => {
          const matched = html.match(pattern);
          if (!matched?.[1]) {
            return null;
          }

          try {
            return JSON.parse(matched[1]);
          } catch (_error) {
            return null;
          }
        };

        const initialState =
          window.__INITIAL_STATE__ ||
          parseInlineJson(/window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});/u);
        const inlinePlayInfo =
          window.__playinfo__ ||
          parseInlineJson(/window\.__playinfo__\s*=\s*(\{[\s\S]*?\})<\/script>/u);
        const videoData =
          initialState?.videoData ||
          initialState?.videoInfo ||
          initialState?.video ||
          null;
        const pageNumber = Number(new URL(finalUrl).searchParams.get("p") || 1) || 1;
        const pages = Array.isArray(videoData?.pages) ? videoData.pages : [];
        const matchedPage = pages.find((item) => Number(item?.page) === pageNumber);
        const bvid =
          String(videoData?.bvid || "").trim() ||
          String(finalUrl.match(/\/video\/(BV[0-9A-Za-z]+)/u)?.[1] || "").trim();
        const aid =
          String(videoData?.aid || "").trim() ||
          String(finalUrl.match(/\/video\/av(\d+)/iu)?.[1] || "").trim();
        const cid = String(
          matchedPage?.cid ||
            videoData?.cid ||
            pages[0]?.cid ||
            "",
        ).trim();

        const hasPlayableData = (payload) => {
          const durlItems = Array.isArray(payload?.durl) ? payload.durl : [];
          const dashItems = Array.isArray(payload?.dash?.video) ? payload.dash.video : [];
          return durlItems.length > 0 || dashItems.length > 0;
        };

        let playData = inlinePlayInfo?.data || null;
        if ((bvid || aid) && cid) {
          const qualityLevels = [127, 120, 116, 112, 80, 64, 32, 16];
          for (const quality of qualityLevels) {
            if (hasPlayableData(playData)) {
              break;
            }

            const searchParams = new URLSearchParams({
              cid,
              qn: String(quality),
              fnval: "0",
              fnver: "0",
              fourk: "1",
            });
            if (bvid) {
              searchParams.set("bvid", bvid);
            } else if (aid) {
              searchParams.set("aid", aid);
            }

            try {
              const response = await fetch(
                `https://api.bilibili.com/x/player/playurl?${searchParams.toString()}`,
                {
                  credentials: "include",
                },
              );
              if (!response.ok) {
                continue;
              }

              const payload = await response.json();
              if (hasPlayableData(payload?.data)) {
                playData = payload.data;
                break;
              }
            } catch (_error) {
              // Ignore tab-local playback requests and continue lowering quality.
            }
          }
        }

        return {
          html,
          finalUrl,
          initialState,
          playData,
          currentVideoUrl,
        };
      },
    });
  };

  try {
    const results = await execute("MAIN");
    return Array.isArray(results) ? results[0]?.result || null : null;
  } catch (_error) {
    const results = await execute(undefined);
    return Array.isArray(results) ? results[0]?.result || null : null;
  }
}

function normalizeBilibiliFetchError(error) {
  const message = String(error?.message || error || "");
  if (/412/u.test(message)) {
    return new Error("B站触发 412 风控，请先打开该视频页并点“填入当前页”后再解析。");
  }

  return error instanceof Error ? error : new Error(message || "B站解析失败。");
}

function inferPlatform(url) {
  if (!url) {
    return { key: "", label: "未识别", canRemoteParse: false };
  }

  try {
    const hostname = new URL(url).hostname;
    const matched = COLLECTOR_PLATFORMS.find((item) => item.hostPattern.test(hostname));
    return matched || { key: "", label: "未识别", canRemoteParse: false };
  } catch (_error) {
    return { key: "", label: "未识别", canRemoteParse: false };
  }
}

function isSupportedPlatform(platformKey) {
  return ["douyin", "rednote", "jimeng", "twitter", "bilibili"].includes(platformKey);
}

function normalizeInputUrl(value) {
  const raw = cleanupEncodedText(safeDecodeURIComponent(String(value || "").trim()));
  if (!raw) {
    return "";
  }

  const extracted = extractPrimaryUrl(raw) || raw;
  const normalizedCandidate = normalizeUrlCandidate(extracted);
  const withProtocol =
    /^https?:\/\//iu.test(normalizedCandidate) ? normalizedCandidate : `https://${normalizedCandidate}`;

  try {
    return new URL(withProtocol).toString();
  } catch (_error) {
    return normalizedCandidate;
  }
}

function normalizeComparableUrl(value) {
  const normalized = normalizeInputUrl(value);
  if (!normalized) {
    return "";
  }

  try {
    const target = new URL(normalized);
    target.hash = "";
    return target.toString().replace(/\/$/u, "");
  } catch (_error) {
    return normalized.replace(/\/$/u, "");
  }
}

function extractTweetId(url) {
  const matched = String(url || "").match(/\/status\/(\d+)/u);
  return matched ? matched[1] : "";
}

function extractDouyinAwemeId(url) {
  const source = String(url || "");
  if (!source) {
    return "";
  }

  const patterns = [
    /\/(?:video|note|share\/video|share\/note)\/(\d+)/u,
    /[?&](?:modal_id|aweme_id|group_id|item_id)=(\d+)/u,
  ];

  for (const pattern of patterns) {
    const matched = source.match(pattern);
    if (matched?.[1]) {
      return matched[1];
    }
  }

  try {
    const target = new URL(normalizeInputUrl(source));
    const searchParams = target.searchParams;
    return (
      searchParams.get("modal_id") ||
      searchParams.get("aweme_id") ||
      searchParams.get("group_id") ||
      searchParams.get("item_id") ||
      ""
    );
  } catch (_error) {
    return "";
  }
}

function extractBilibiliBvid(url) {
  const matched = String(url || "").match(/\/video\/(BV[0-9A-Za-z]+)/u);
  return matched?.[1] || "";
}

function extractBilibiliAid(url) {
  const matched = String(url || "").match(/\/video\/av(\d+)/iu);
  return matched?.[1] || "";
}

function extractBilibiliPageNumber(url) {
  try {
    const target = new URL(normalizeInputUrl(url));
    const page = Number(target.searchParams.get("p") || 1);
    return Number.isFinite(page) && page > 0 ? page : 1;
  } catch (_error) {
    return 1;
  }
}

function extractPrimaryUrl(value) {
  const supportedUrl = extractSupportedUrl(value);
  if (supportedUrl) {
    return supportedUrl;
  }

  return extractFirstUrl(value);
}

function extractSupportedUrl(value) {
  const urls = extractUrlCandidates(value);
  return (
    urls.find((url) => {
      return isSupportedPlatform(inferPlatform(url).key);
    }) || ""
  );
}

function extractFirstUrl(value) {
  return extractUrlCandidates(value)[0] || "";
}

function extractUrlCandidates(value) {
  const source = cleanupEncodedText(safeDecodeURIComponent(String(value || "")));
  if (!source) {
    return [];
  }

  const candidates = [
    ...(source.match(/(?:https?:\/\/|www\.)[^\s"'<>，。；；、！!？?\u3000]+/giu) || []),
    ...(source.match(
      /(?:v\.douyin\.com|(?:www\.)?douyin\.com|(?:www\.)?iesdouyin\.com|(?:www\.)?xiaohongshu\.com|xhslink\.com|x\.com|twitter\.com|jimeng\.jianying\.com|(?:www\.|m\.)?bilibili\.com|b23\.tv)[^\s"'<>，。；；、！!？?\u3000]*/giu,
    ) || []),
  ];

  return Array.from(
    new Set(
      candidates
        .map((item) => normalizeUrlCandidate(item))
        .filter(Boolean),
    ),
  );
}

function normalizeUrlCandidate(value) {
  return String(value || "")
    .trim()
    .replace(/^[("'“”‘’【（]+/u, "")
    .replace(/[)"'“”‘’】）>,，。；;！!？?]+$/u, "");
}

function parseRenderDataFromHtml(html) {
  const matched = String(html || "").match(
    /<script[^>]*id=["']RENDER_DATA["'][^>]*>([\s\S]*?)<\/script>/iu,
  );

  if (!matched?.[1]) {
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

function parseBilibiliInitialStateFromHtml(html) {
  const matched = String(html || "").match(
    /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});/u,
  );
  if (!matched?.[1]) {
    return null;
  }

  try {
    return JSON.parse(matched[1]);
  } catch (_error) {
    return null;
  }
}

function parseBilibiliPlayinfoFromHtml(html) {
  const matched = String(html || "").match(
    /window\.__playinfo__\s*=\s*(\{[\s\S]*?\})<\/script>/u,
  );
  if (!matched?.[1]) {
    return null;
  }

  try {
    return JSON.parse(matched[1]);
  } catch (_error) {
    return null;
  }
}

function extractBilibiliVideoData(initialState) {
  if (!initialState || typeof initialState !== "object") {
    return null;
  }

  return (
    initialState.videoData ||
    initialState.videoInfo ||
    initialState.video ||
    findObjectByKey(initialState, "videoData", 4)
  );
}

function buildBilibiliViewApiUrl({ bvid, aid }) {
  const searchParams = new URLSearchParams();
  if (bvid) {
    searchParams.set("bvid", bvid);
  } else if (aid) {
    searchParams.set("aid", aid);
  }

  return `https://api.bilibili.com/x/web-interface/view?${searchParams.toString()}`;
}

function buildBilibiliPlayurlApiUrl({ bvid, aid, cid }) {
  const searchParams = new URLSearchParams({
    cid: String(cid || ""),
    qn: "127",
    fnval: "0",
    fnver: "0",
    fourk: "1",
  });

  if (bvid) {
    searchParams.set("bvid", bvid);
  } else if (aid) {
    searchParams.set("aid", aid);
  }

  return `https://api.bilibili.com/x/player/playurl?${searchParams.toString()}`;
}

function resolveBilibiliCid(videoData, pageNumber = 1) {
  if (!videoData || typeof videoData !== "object") {
    return "";
  }

  const pages = Array.isArray(videoData.pages) ? videoData.pages : [];
  const matchedPage = pages.find((item) => Number(item?.page) === Number(pageNumber));
  return String(
    matchedPage?.cid ||
      videoData.cid ||
      pages[0]?.cid ||
      "",
  ).trim();
}

function extractBilibiliProgressiveUrls(playData) {
  const durlItems = Array.isArray(playData?.durl) ? playData.durl : [];
  return dedupeUrls(
    durlItems
      .map((item) => item?.url || "")
      .filter((url) => /\.mp4(?:$|\?)/iu.test(url)),
  );
}

function pickBestBilibiliDashVideoUrl(dash) {
  const candidates = Array.isArray(dash?.video) ? dash.video : [];
  if (!candidates.length) {
    return "";
  }

  const scored = candidates
    .map((item) => ({
      url: normalizeInputUrl(item?.baseUrl || item?.base_url || item?.url || ""),
      score:
        toFiniteNumber(item?.bandwidth) +
        toFiniteNumber(item?.width) * toFiniteNumber(item?.height) +
        toFiniteNumber(item?.id),
    }))
    .filter((item) => /^https?:\/\//iu.test(item.url));

  if (!scored.length) {
    return "";
  }

  scored.sort((left, right) => right.score - left.score);
  return scored[0].url;
}

function buildDouyinPreviewAttempt(html, finalUrl, targetAwemeId) {
  const cleanHtml = cleanupEncodedText(html);
  const renderData = parseRenderDataFromHtml(html);
  const detail = findDouyinWorkDetail(renderData, targetAwemeId);
  const exactMatch = isMatchingDouyinDetail(detail, targetAwemeId);
  const htmlVideos = collectMatchedUrls(cleanHtml, [
    /https?:\/\/[^\s"'<>]+mime_type=video_[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]+\.mp4[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]*douyinvod\.com[^\s"'<>]*/giu,
  ]);
  const htmlImages = collectMatchedUrls(cleanHtml, [
    /https?:\/\/[^\s"'<>]*(?:douyinpic|byteimg|tos-cn)[^\s"'<>]*/giu,
    /https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)[^\s"'<>]*/giu,
  ]).filter((item) => !isVideoUrl(item));

  return {
    html,
    finalUrl,
    detail,
    exactMatch,
    normalized:
      detail && (exactMatch || !targetAwemeId) ? normalizeDouyinDetail(detail) : null,
    htmlVideos,
    htmlImages,
    hasMedia: Boolean(detail || htmlVideos.length || htmlImages.length),
  };
}

function buildDouyinDetailUrlCandidates(awemeId, baseUrls = []) {
  if (!awemeId) {
    return [];
  }

  const candidates = [
    ...baseUrls,
    `https://www.douyin.com/discover?modal_id=${awemeId}`,
    `https://www.douyin.com/video/${awemeId}`,
    `https://www.douyin.com/note/${awemeId}`,
    `https://www.douyin.com/jingxuan?modal_id=${awemeId}`,
  ];

  return Array.from(
    new Set(
      candidates
        .map((item) => normalizeInputUrl(item))
        .filter(Boolean),
    ),
  );
}

function findDouyinWorkDetail(renderData, targetAwemeId = "") {
  if (!renderData || typeof renderData !== "object") {
    return null;
  }

  let fallback = null;
  const consider = (candidate) => {
    if (!isValidDouyinDetail(candidate)) {
      return null;
    }

    if (!fallback) {
      fallback = candidate;
    }

    if (isMatchingDouyinDetail(candidate, targetAwemeId)) {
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

    const iterable = Array.isArray(current)
      ? current.slice(0, targetAwemeId ? 200 : 20)
      : Object.values(current);
    iterable.forEach((item) => {
      if (item && typeof item === "object") {
        queue.push(item);
      }
    });
  }

  return fallback;
}

function isValidDouyinDetail(value) {
  if (!value || typeof value !== "object") {
    return false;
  }

  const hasId = Boolean(value.awemeId || value.aweme_id || value.groupId);
  const hasMedia = Boolean(value.video) || hasNonEmptyArray(value.images);
  const hasAuthor = Boolean(value.authorInfo || value.author || value.authorUserId);

  return hasId && hasMedia && hasAuthor;
}

function getDouyinDetailId(detail) {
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

function isMatchingDouyinDetail(detail, targetAwemeId) {
  if (!detail) {
    return false;
  }

  if (!targetAwemeId) {
    return true;
  }

  return getDouyinDetailId(detail) === String(targetAwemeId).trim();
}

function normalizeDouyinDetail(detail) {
  const authorInfo = detail.authorInfo || detail.author || {};
  const content = firstText(detail.desc, detail.itemTitle, detail.caption, "");
  const videoUrl = pickBestVideoUrl(detail.video, detail.download);
  const images = extractDouyinImageUrls(detail.images, detail.imageInfos);

  return {
    author: firstText(authorInfo.nickname, authorInfo.remarkName, detail.nickname, ""),
    title: firstText(detail.itemTitle, content, ""),
    content,
    videos: videoUrl ? [videoUrl] : [],
    images: videoUrl ? [] : images,
    tags: dedupeValues([
      ...(Array.isArray(detail.textExtra)
        ? detail.textExtra
            .map((item) => item?.hashtagName || item?.name || "")
            .filter(Boolean)
        : []),
      ...extractHashtags(content),
      "抖音",
    ]),
    publishedAt: formatTimestamp(detail.createTime),
    stats: {
      diggCount: detail.stats?.diggCount ?? detail.statistics?.diggCount ?? 0,
      commentCount: detail.stats?.commentCount ?? detail.statistics?.commentCount ?? 0,
      collectCount: detail.stats?.collectCount ?? detail.statistics?.collectCount ?? 0,
      shareCount: detail.stats?.shareCount ?? detail.statistics?.shareCount ?? 0,
    },
  };
}

function pickBestVideoUrl(video, downloadInfo) {
  const candidates = [];
  const addCandidate = (url, score = 0) => {
    const normalized = normalizeInputUrl(url);
    if (/^https?:\/\//iu.test(normalized)) {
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

function extractDouyinImageUrls(images, imageInfos) {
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
      // Ignore invalid image data.
    }
  }

  return dedupeUrls(
    items.flatMap((item) => {
      return Array.from(collectNestedUrls(item))
        .map(normalizeInputUrl)
        .filter((url) => /^https?:\/\//iu.test(url) && !isVideoUrl(url));
    }),
  );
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

function collectNestedUrls(input, depth = 0, output = new Set()) {
  if (!input || depth > 6) {
    return output;
  }

  if (typeof input === "string") {
    const normalized = normalizeInputUrl(cleanupEncodedText(input));
    if (/^https?:\/\//iu.test(normalized)) {
      output.add(normalized);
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

function findObjectByKey(input, targetKey, maxDepth = 6) {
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

function extractTwitterVideoUrls(mediaItem) {
  const variantUrls = extractTwitterVariantUrls(mediaItem);
  if (variantUrls.length) {
    return [variantUrls[0]];
  }

  const fallbackUrls = Array.from(collectNestedUrls(mediaItem))
    .map(normalizeInputUrl)
    .filter((item) => isVideoUrl(item) || /video\.twimg\.com|ext_tw_video/iu.test(item));

  if (!fallbackUrls.length) {
    return [];
  }

  const bestFallback = pickBestTwitterVideoUrl(
    fallbackUrls.map((url) => ({ url })),
  );
  return bestFallback ? [bestFallback] : [];
}

function extractTwitterVariantUrls(mediaItem) {
  const videoInfo = findObjectByKey(mediaItem, "video_info");
  const directVariants = Array.isArray(videoInfo?.variants) ? videoInfo.variants : [];
  const nestedVariants = Array.isArray(findObjectByKey(mediaItem, "variants"))
    ? findObjectByKey(mediaItem, "variants")
    : [];
  const variantCandidates = directVariants.length ? directVariants : nestedVariants;

  if (!variantCandidates.length) {
    return [];
  }

  const bestUrl = pickBestTwitterVideoUrl(variantCandidates);
  return bestUrl ? [bestUrl] : [];
}

function pickBestTwitterVideoUrl(variants) {
  const scoredVariants = variants
    .map((variant) => normalizeTwitterVideoVariant(variant))
    .filter(Boolean)
    .sort(compareTwitterVideoVariants);

  return scoredVariants[0]?.url || "";
}

function normalizeTwitterVideoVariant(variant) {
  const rawUrl =
    typeof variant === "string"
      ? variant
      : variant?.url || variant?.src || variant?.playbackUrl || "";
  const url = normalizeInputUrl(rawUrl);

  if (!url || !/^https?:\/\//iu.test(url)) {
    return null;
  }

  if (!isVideoUrl(url) && !/video\.twimg\.com|ext_tw_video/iu.test(url)) {
    return null;
  }

  const contentType =
    typeof variant === "object" && variant && typeof variant.content_type === "string"
      ? variant.content_type.toLowerCase()
      : inferTwitterVideoContentType(url);

  if (contentType.includes("mpegurl") || /\.m3u8(?:$|\?)/iu.test(url)) {
    return null;
  }

  const bitrate =
    typeof variant === "object" && variant
      ? toFiniteNumber(variant.bitrate || variant.bit_rate)
      : extractTwitterBitrateFromUrl(url);
  const resolution = extractTwitterResolutionFromUrl(url);

  return {
    url,
    bitrate,
    width: resolution.width,
    height: resolution.height,
    contentType,
  };
}

function compareTwitterVideoVariants(left, right) {
  return (
    compareNumbersDesc(left.bitrate, right.bitrate) ||
    compareNumbersDesc(left.width * left.height, right.width * right.height) ||
    compareNumbersDesc(left.width, right.width) ||
    compareNumbersDesc(left.height, right.height) ||
    compareNumbersDesc(left.url.length, right.url.length)
  );
}

function compareNumbersDesc(left, right) {
  return toFiniteNumber(right) - toFiniteNumber(left);
}

function inferTwitterVideoContentType(url) {
  if (/\.mp4(?:$|\?)/iu.test(url)) {
    return "video/mp4";
  }

  if (/\.m3u8(?:$|\?)/iu.test(url)) {
    return "application/x-mpegURL";
  }

  return "";
}

function extractTwitterBitrateFromUrl(url) {
  const matched = String(url || "").match(/[?&](?:bitrate|br)=(\d+)/iu);
  return matched ? toFiniteNumber(matched[1]) : 0;
}

function extractTwitterResolutionFromUrl(url) {
  const matched = String(url || "").match(/\/(\d{2,5})x(\d{2,5})\//u);
  if (!matched) {
    return { width: 0, height: 0 };
  }

  return {
    width: toFiniteNumber(matched[1]),
    height: toFiniteNumber(matched[2]),
  };
}

function collectMatchedUrls(source, patterns) {
  return dedupeUrls(
    patterns.flatMap((pattern) => String(source || "").match(pattern) || []),
  );
}

function collectMetaMatches(html, attrName, attrValue) {
  const escapedAttr = escapeRegExp(attrValue);
  const pattern = new RegExp(
    `<meta[^>]+${attrName}=["']${escapedAttr}["'][^>]+content=["']([^"']+)`,
    "giu",
  );

  const matches = [];
  let current = pattern.exec(html);
  while (current) {
    matches.push(current[1]);
    current = pattern.exec(html);
  }

  return dedupeUrls(matches);
}

function extractMetaContentFromHtml(html, attrName, attrValue) {
  return collectMetaMatches(html, attrName, attrValue)[0] || "";
}

function extractTagTextFromHtml(html, tagName) {
  const pattern = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "iu");
  return cleanupEncodedText(String(html || "").match(pattern)?.[1] || "");
}

function extractCountFromHtml(html, fieldName) {
  const pattern = new RegExp(`"${escapeRegExp(fieldName)}":(\\d+)`, "u");
  const matched = String(html || "").match(pattern);
  return matched ? Number(matched[1]) : 0;
}

function formatTwitterDate(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleString("zh-CN", { hour12: false });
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

function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch (_error) {
    return value;
  }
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
    .replace(/&amp;/gu, "&")
    .replace(/\s+/gu, " ")
    .trim();
}

function matchText(source, pattern) {
  const matched = String(source || "").match(pattern);
  return cleanupEncodedText(matched?.[1] || "");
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
      return cleanupEncodedText(value);
    }
  }

  return "";
}

function sanitizeText(value) {
  return cleanupEncodedText(value)
    .replace(/[\\/:*?"<>|]/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
}

function dedupeValues(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function dedupeUrls(values) {
  return dedupeValues(
    values
      .map((url) => normalizeInputUrl(url))
      .filter((url) => /^https?:\/\//iu.test(url)),
  );
}

function hasNonEmptyArray(value) {
  return Array.isArray(value) && value.length > 0;
}

function isVideoUrl(url) {
  const target = String(url || "").toLowerCase();
  return (
    /\.(mp4|mov|m4v|m4s)(?:$|\?)/iu.test(target) ||
    /mime_type=video/iu.test(target) ||
    /douyinvod\.com|video\.twimg\.com|ext_tw_video|bilivideo\.(?:com|cn)/iu.test(target)
  );
}

function toFiniteNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;")
    .replace(/"/gu, "&quot;")
    .replace(/'/gu, "&#39;");
}

function escapeRegExp(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}
