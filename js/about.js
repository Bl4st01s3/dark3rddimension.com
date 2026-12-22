// Renders the About / Creator Data page from `aboutData` (js/about-data.js).
// You shouldn't need to edit this file — change the text in about-data.js instead.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof aboutData === "undefined") {
    console.error("aboutData is not defined. Ensure about-data.js is loaded before about.js.");
    return;
  }

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Header
  const classificationEl = document.getElementById("about-classification");
  const statusEl = document.getElementById("about-status");
  const titleEl = document.getElementById("about-title");
  const subtitleEl = document.getElementById("about-subtitle");

  if (classificationEl) classificationEl.textContent = `// CLASSIFICATION: ${aboutData.classification || ""}`;
  if (statusEl) statusEl.textContent = `// STATUS: ${aboutData.status || ""}`;
  if (titleEl) titleEl.textContent = aboutData.title || "";
  if (subtitleEl) subtitleEl.textContent = aboutData.subtitle || "";

  // Sections
  const grid = document.getElementById("about-grid");
  if (!grid) return;

  grid.innerHTML = (aboutData.sections || [])
    .map((section, index) => {
      const sectorNum = String(index + 1).padStart(2, "0");
      const sectionLinks = Object.assign({}, aboutData.text_links, section.text_links);
      const linkUsage = {};
      const formatText = (text) =>
        window.D3DText
          ? window.D3DText.formatInlineLinks(text, sectionLinks, linkUsage)
          : escapeHtml(text);

      const paragraphs = (section.paragraphs || [])
        .map((text) => `<p>${formatText(text)}</p>`)
        .join("");

      const fleet = section.fleet && section.fleet.length
        ? `<ul class="fleet-list">${section.fleet
            .map(
              (item) => `
                <li>
                  <span class="fleet-unit">${escapeHtml(item.unit)}</span>
                  <span class="fleet-name">${escapeHtml(item.name)}</span>
                  ${formatText(item.description)}
                </li>`
            )
            .join("")}</ul>`
        : "";

      const specs = section.specs && section.specs.length
        ? `<ul class="spec-list">${section.specs
            .map(
              (item) => `
                <li>
                  <span class="spec-label">${escapeHtml(item.label)}</span>
                  ${formatText(item.text)}
                </li>`
            )
            .join("")}</ul>`
        : "";

      return `
        <article class="holo-tile about-panel wide">
          <div class="tile-frame">
            <p class="mono">SECTOR ${sectorNum}</p>
            <h2>${escapeHtml(section.heading)}</h2>
            ${paragraphs}
            ${fleet}
            ${specs}
          </div>
        </article>`;
    })
    .join("");
});

