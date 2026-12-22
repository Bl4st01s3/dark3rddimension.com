// Renders the Downloads page (downloads.html) from `projectData` (js/projects.js).
// Only projects with at least one link marked `"download": true` are listed here,
// so reference-only links and inline `text_links` are automatically excluded.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof projectData === "undefined") {
    console.error("projectData is not defined. Ensure projects.js is loaded before downloads.js.");
    return;
  }

  const SECTION_LABELS = {
    workbench: "ON THE WORKBENCH",
    archive: "ARCHIVE",
    background_threads: "BACKGROUND THREADS"
  };

  const escapeHtml = (value) =>
    window.D3DText
      ? window.D3DText.escapeHtml(value)
      : String(value ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");

  function getImageSources(item) {
    if (item.counts && item.image_folder) {
      const folder = item.image_folder.endsWith("/") ? item.image_folder : item.image_folder + "/";
      const list = [];
      Object.keys(item.counts).forEach((ext) => {
        for (let i = 1; i <= item.counts[ext]; i++) {
          list.push(`${folder}${i}.${ext}`);
        }
      });
      return list;
    }
    return Array.isArray(item.images) ? item.images : [];
  }

  function getSummary(item) {
    const raw = window.D3DText
      ? window.D3DText.stripInlineLinkMarkup(item.description || "", item.text_links)
      : (item.description || "");
    const firstPara = raw.split(/\n\s*\n/).map((p) => p.trim()).find(Boolean) || "";
    const snippet = firstPara.length > 190 ? firstPara.substring(0, 187).trimEnd() + "..." : firstPara;
    return escapeHtml(snippet);
  }

  function isSafeUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return false;
    if (/^(https?:\/\/|\/|#|\.\.?\/)/i.test(trimmed)) return true;
    return !/^[a-z][a-z0-9+.-]*:/i.test(trimmed);
  }

  const orderedKeys = ["workbench", "archive", "background_threads"];
  Object.keys(projectData).forEach((key) => {
    if (!orderedKeys.includes(key)) orderedKeys.push(key);
  });

  const entries = [];
  orderedKeys.forEach((key) => {
    (projectData[key] || []).forEach((project) => {
      const downloadLinks = (project.links || []).filter(
        (link) => link && link.url && link.download === true && isSafeUrl(link.url)
      );
      if (downloadLinks.length > 0) {
        entries.push({
          project,
          sectionKey: key,
          sectionLabel: SECTION_LABELS[key] || key.toUpperCase().replace(/_/g, " "),
          downloadLinks
        });
      }
    });
  });

  const countEl = document.getElementById("downloads-count");
  if (countEl) {
    countEl.textContent = `// RELEASES: ${String(entries.length).padStart(2, "0")} ONLINE`;
  }

  const grid = document.getElementById("downloads-grid");
  if (!grid) return;

  if (entries.length === 0) {
    grid.innerHTML = `<p class="project-no-links">// NO PUBLIC DOWNLOADS AVAILABLE YET</p>`;
    return;
  }

  grid.innerHTML = entries
    .map(({ project, sectionLabel, downloadLinks }) => {
      const detailHref = project.slug
        ? `project.html?id=${encodeURIComponent(project.slug)}`
        : (project.link || "#");

      const imageSources = getImageSources(project);
      const imageHtml = imageSources.length
        ? `<a href="${detailHref}" class="download-image-link">
            <div class="tile-image-container" data-slideshow="${imageSources.length > 1 ? "true" : "false"}">
              ${imageSources
                .map(
                  (src, idx) =>
                    `<img src="${escapeHtml(src)}" class="tile-image ${idx === 0 ? "active" : ""}" alt="${escapeHtml(project.title)} preview" loading="lazy">`
                )
                .join("")}
            </div>
          </a>`
        : "";

      const chipClass = (project.status || "").toUpperCase() === "LIVE" ? "chip live" : "chip";

      const downloadButtons = downloadLinks
        .map((link) => {
          const cleanUrl = String(link.url).trim();
          const isExternal = /^https?:\/\//i.test(cleanUrl);
          const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `<a class="btn holo-btn primary" href="${escapeHtml(cleanUrl)}"${targetAttr}><span class="holo-btn-text">${escapeHtml(link.label || "Download")}</span></a>`;
        })
        .join("");

      return `
        <article class="holo-tile download-card">
          <div class="tile-frame">
            ${imageHtml}
            <div class="download-meta">
              <span class="mono">${escapeHtml(project.id)}</span>
              <span class="download-cat">${escapeHtml(sectionLabel)}</span>
              <span class="${chipClass}">${escapeHtml(project.status)}</span>
            </div>
            <h2><a href="${detailHref}" class="download-title-link">${escapeHtml(project.title)}</a></h2>
            <p class="download-summary">${getSummary(project)}</p>
            <div class="download-actions">
              ${downloadButtons}
              <a class="btn holo-btn ghost" href="${detailHref}"><span class="holo-btn-text">Project Details</span></a>
            </div>
          </div>
        </article>`;
    })
    .join("");

  if (typeof initSlideshows === "function") {
    initSlideshows(grid);
  }
});
