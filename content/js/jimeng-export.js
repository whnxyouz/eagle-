(function bootstrapJimengExport() {
  if (!/(^|\.)jianying\.com$/u.test(location.hostname)) {
    return;
  }

  const EXPORT_BUTTON_CLASS = "haocai-jimeng-export-btn";
  const EXPORT_BUTTON_BUSY_CLASS = "is-busy";
  const EXPORT_BUTTON_SUCCESS_CLASS = "is-success";
  const FLOATING_HOST_CLASS = "haocai-jimeng-export-host";
  const WORK_DETAIL_ROW_CLASS = "haocai-jimeng-workdetail-export-row";
  const MODAL_SELECTOR = ".modal-wrapper-zNMW06";
  const ACTION_BAR_SELECTOR = ".operation-buttons-H5Rhlq, .button-group-gijUWa.button-group-top-lwcMuT";
  const MAIN_CONTAINER_SELECTORS = [
    ".main-container-TZJQnZ",
    ".main-container-vOi5kQ",
  ];

  let injectScheduled = false;

  const observer = new MutationObserver(() => {
    scheduleInject();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  scheduleInject();

  function scheduleInject() {
    if (injectScheduled) {
      return;
    }

    injectScheduled = true;
    window.requestAnimationFrame(() => {
      injectScheduled = false;
      injectGenerateModalButtons();
      injectWorkDetailButton();
    });
  }

  function injectGenerateModalButtons() {
    findVisibleModals().forEach((modal) => {
      if (modal.querySelector(`.${EXPORT_BUTTON_CLASS}`)) {
        return;
      }

      const actionBar = modal.querySelector(ACTION_BAR_SELECTOR);
      const host = actionBar || ensureFloatingHost(modal);
      if (!host) {
        return;
      }

      host.appendChild(createExportButton("generate"));
    });
  }

  function injectWorkDetailButton() {
    if (!isWorkDetailPage()) {
      return;
    }

    const actionRow = findWorkDetailActionRow();
    if (!actionRow || actionRow.parentElement?.querySelector(`.${WORK_DETAIL_ROW_CLASS}`)) {
      return;
    }

    const row = document.createElement("div");
    row.className = WORK_DETAIL_ROW_CLASS;
    row.appendChild(createExportButton("workdetail"));
    actionRow.insertAdjacentElement("afterend", row);
  }

  function createExportButton(target) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = EXPORT_BUTTON_CLASS;
    button.dataset.exportTarget = target;
    button.innerHTML = `
      <span class="${EXPORT_BUTTON_CLASS}__icon" aria-hidden="true">↓</span>
      <span class="${EXPORT_BUTTON_CLASS}__label">导入Eagle</span>
    `;
    button.addEventListener("click", handleExportClick);
    return button;
  }

  function ensureFloatingHost(modal) {
    const contentRoot = resolveMainContainer(modal) || modal;
    if (!(contentRoot instanceof HTMLElement)) {
      return null;
    }

    let host = contentRoot.querySelector(`.${FLOATING_HOST_CLASS}`);
    if (host) {
      return host;
    }

    if (window.getComputedStyle(contentRoot).position === "static") {
      contentRoot.style.position = "relative";
    }

    host = document.createElement("div");
    host.className = FLOATING_HOST_CLASS;
    contentRoot.appendChild(host);
    return host;
  }

  async function handleExportClick(event) {
    event.preventDefault();
    event.stopPropagation();

    const button = event.currentTarget;
    if (!(button instanceof HTMLElement) || button.classList.contains(EXPORT_BUTTON_BUSY_CLASS)) {
      return;
    }

    setButtonState(button, "导入中...", { busy: true });

    try {
      const payload =
        button.dataset.exportTarget === "workdetail"
          ? await collectWorkDetailPayload()
          : await collectGeneratePayload(button.closest(MODAL_SELECTOR));
      await queueEagleImport(payload);
      setButtonState(button, "已导入", { success: true });
      window.setTimeout(() => {
        setButtonState(button, "导入Eagle");
      }, 1400);
    } catch (error) {
      console.error("Jimeng export failed:", error);
      setButtonState(button, "导入失败");
      notifyError(error?.message || "即梦导入 Eagle 失败，请稍后重试。");
      window.setTimeout(() => {
        setButtonState(button, "导入Eagle");
      }, 1400);
    }
  }

  async function collectGeneratePayload(modal) {
    const container = resolveMainContainer(modal);
    if (!container) {
      throw new Error("请先打开即梦生成结果弹窗后再导入。");
    }

    let preview = null;
    if (typeof collectJimengGeneratePreview === "function") {
      preview = await collectJimengGeneratePreview();
    }

    const mediaUrls = dedupeUrls(
      preview?.mediaUrls?.length
        ? preview.mediaUrls
        : await collectMediaUrlsFallback(container),
    );

    if (!mediaUrls.length) {
      throw new Error("当前即梦弹窗没有识别到可导入的图片或视频。");
    }

    const description =
      preview?.metadata?.description ||
      preview?.content ||
      collectPromptTextFallback(container);
    const title =
      preview?.metadata?.title ||
      preview?.title ||
      buildFallbackJimengTitle();
    const authorName = resolveJimengAuthorName();

    return {
      title,
      description: String(description || "").trim(),
      mediaUrls,
      sourceUrl: location.href,
      authorName,
    };
  }

  async function collectWorkDetailPayload() {
    let preview = null;
    if (typeof collectJimengWorkDetailPreview === "function") {
      preview = await collectJimengWorkDetailPreview();
    }

    const mediaUrls = dedupeUrls(
      preview?.mediaUrls?.length
        ? preview.mediaUrls
        : await collectWorkDetailMediaUrlsFallback(),
    );

    if (!mediaUrls.length) {
      throw new Error("当前即梦作品详情页没有识别到可导入的图片或视频。");
    }

    const title =
      preview?.metadata?.title ||
      preview?.title ||
      buildFallbackJimengTitle();
    const description =
      extractPromptSectionText(document.body) ||
      preview?.metadata?.description ||
      preview?.content ||
      "";
    const authorName = resolveJimengAuthorName();

    return {
      title,
      description: String(description || "").trim(),
      mediaUrls,
      sourceUrl: location.href,
      authorName,
    };
  }

  function resolveMainContainer(modal) {
    if (!modal) {
      return null;
    }

    for (const selector of MAIN_CONTAINER_SELECTORS) {
      const found = modal.querySelector(selector);
      if (found) {
        return found;
      }
    }

    return null;
  }

  async function queueEagleImport(payload) {
    const settings = await new Promise((resolve) => {
      chrome.storage.local.get(
        {
          eagleToken: "",
          eagleAuthorTag: false,
        },
        resolve,
      );
    });

    if (!settings.eagleToken) {
      throw new Error("请先在插件设置中配置 Eagle Token。");
    }

    const tags = ["即梦 AI"];
    if (settings.eagleAuthorTag && payload.authorName) {
      tags.push(`@${payload.authorName}`);
    }

    chrome.runtime.sendMessage({
      action: "download_images",
      images: payload.mediaUrls,
      mode: "eagle",
      metadata: {
        title: payload.title,
        description: payload.description || "",
        url: payload.sourceUrl,
        website: payload.sourceUrl,
        tags: Array.from(new Set(tags)),
      },
    });
  }

  function collectPromptTextFallback(container) {
    if (typeof getJimengGeneratePromptContent === "function") {
      return getJimengGeneratePromptContent(container);
    }

    const chunks = [];
    const promptNodes = container.querySelectorAll(
      ".prompt-value-container-HNplhY, .prompt-tags-wzIlSn, .prompt-tags-kb3imp, .labels-oyIb66",
    );
    promptNodes.forEach((node) => {
      const text = safeText(node);
      if (text) {
        chunks.push(text);
      }
    });

    return chunks.join("\n\n");
  }

  async function collectMediaUrlsFallback(container) {
    if (typeof getMediaUrlsJimengGenerate === "function") {
      return getMediaUrlsJimengGenerate(container);
    }

    const fromVideos = Array.from(container.querySelectorAll("video"))
      .map((node) => {
        return (
          node.querySelector("source")?.src ||
          node.currentSrc ||
          node.src ||
          ""
        );
      })
      .filter((url) => /^https?:\/\//iu.test(url));

    if (fromVideos.length) {
      return fromVideos;
    }

    return Array.from(container.querySelectorAll("img"))
      .map((node) => node.currentSrc || node.src || "")
      .filter((url) => /^https?:\/\//iu.test(url))
      .filter((url) => !/avatar|profile|icon/iu.test(url));
  }

  async function collectWorkDetailMediaUrlsFallback() {
    if (typeof getMediaUrlsJimeng === "function") {
      return getMediaUrlsJimeng();
    }

    const videos = Array.from(document.querySelectorAll("video"))
      .map((node) => node.querySelector("source")?.src || node.currentSrc || node.src || "")
      .filter((url) => /^https?:\/\//iu.test(url));
    if (videos.length) {
      return videos;
    }

    return Array.from(document.querySelectorAll("img"))
      .map((node) => node.currentSrc || node.src || "")
      .filter((url) => /^https?:\/\//iu.test(url))
      .filter((url) => !/avatar|profile|icon/iu.test(url));
  }

  function findVisibleModals() {
    return Array.from(document.querySelectorAll(MODAL_SELECTOR)).filter((modal) => {
      if (!(modal instanceof HTMLElement)) {
        return false;
      }

      const style = window.getComputedStyle(modal);
      return style.display !== "none" && style.visibility !== "hidden";
    });
  }

  function isWorkDetailPage() {
    if (typeof isJimengWorkDetail === "function") {
      return isJimengWorkDetail();
    }

    return /^\/ai-tool\/work-detail\/\d+/u.test(location.pathname);
  }

  function findWorkDetailActionRow() {
    const actionButtons = findElementsByText(["做同款", "用作参考图"]);
    if (!actionButtons.length) {
      return null;
    }

    const commonAncestor = findClosestCommonAncestor(actionButtons);
    if (commonAncestor instanceof HTMLElement) {
      return commonAncestor;
    }

    const first = actionButtons[0];
    return first?.parentElement || null;
  }

  function findElementsByText(labels) {
    const targets = new Set(labels);
    return Array.from(document.querySelectorAll("button, [role=\"button\"], a, div, span"))
      .filter((node) => {
        const text = safeText(node);
        return text && targets.has(text);
      })
      .map((node) => node.closest("button, [role=\"button\"], a, div") || node)
      .filter(Boolean);
  }

  function findClosestCommonAncestor(nodes) {
    if (!nodes.length) {
      return null;
    }

    const ancestry = [];
    let current = nodes[0];
    while (current) {
      ancestry.push(current);
      current = current.parentElement;
    }

    return ancestry.find((candidate) =>
      nodes.every((node) => candidate === node || candidate.contains(node)),
    ) || null;
  }

  function extractPromptSectionText(root) {
    const sectionLabels = ["图片提示词", "视频提示词", "提示词"];
    const heading = Array.from(root.querySelectorAll("div, span, p, h1, h2, h3, h4"))
      .find((node) => sectionLabels.includes(safeText(node)));

    if (!heading) {
      return "";
    }

    const headingText = safeText(heading);
    let scope = heading.parentElement;
    for (let depth = 0; depth < 5 && scope; depth += 1, scope = scope.parentElement) {
      const extracted = extractPromptLines(scope, headingText);
      if (extracted) {
        return extracted;
      }
    }

    return "";
  }

  function extractPromptLines(scope, headingText) {
    const lines = String(scope?.innerText || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (!lines.length || !lines.includes(headingText)) {
      return "";
    }

    const startIndex = lines.indexOf(headingText);
    const promptLines = [];
    for (let index = startIndex + 1; index < lines.length; index += 1) {
      const line = lines[index];
      if (!line) {
        continue;
      }

      if (/^(做同款|用作参考图|更多)$/u.test(line)) {
        break;
      }

      if (/^(图片|视频)\s+\d+:\d+/u.test(line)) {
        continue;
      }

      if (/^\d+:\d+\s*\|/u.test(line)) {
        continue;
      }

      promptLines.push(line);
    }

    return promptLines.join("\n").trim();
  }

  function setButtonState(button, label, options = {}) {
    button.classList.toggle(EXPORT_BUTTON_BUSY_CLASS, Boolean(options.busy));
    button.classList.toggle(EXPORT_BUTTON_SUCCESS_CLASS, Boolean(options.success));
    const labelNode = button.querySelector(`.${EXPORT_BUTTON_CLASS}__label`);
    if (labelNode) {
      labelNode.textContent = label;
    } else {
      button.textContent = label;
    }
  }

  function notifyError(message) {
    if (typeof showErr === "function") {
      showErr(message);
      return;
    }

    window.alert(message);
  }

  function dedupeUrls(urls) {
    return Array.from(
      new Set(
        (Array.isArray(urls) ? urls : [])
          .map((url) => String(url || "").trim().replace(/&amp;/gu, "&"))
          .filter((url) => /^https?:\/\//iu.test(url)),
      ),
    );
  }

  function dedupeValues(values) {
    return Array.from(
      new Set(
        (Array.isArray(values) ? values : [])
          .map((value) => String(value || "").trim())
          .filter(Boolean),
      ),
    );
  }

  function safeText(node) {
    return node?.textContent?.trim() || node?.innerText?.trim() || "";
  }

  function firstNonEmptyText(...values) {
    for (const value of values) {
      if (typeof value === "string" && value.trim()) {
        return value.trim();
      }
    }

    return "";
  }

  function resolveJimengAuthorName() {
    if (typeof extractJimengAuthorName === "function") {
      return String(extractJimengAuthorName(document) || "").trim();
    }

    return "";
  }

  function buildFallbackJimengTitle() {
    if (typeof buildJimengAuthorLabel === "function") {
      const authorLabel = buildJimengAuthorLabel(resolveJimengAuthorName());
      if (authorLabel && authorLabel !== "即梦AI") {
        return authorLabel;
      }
    }

    return "即梦AI作品";
  }
})();
