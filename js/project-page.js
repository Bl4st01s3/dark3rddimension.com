// Renders the shared project detail page (project.html?id=<slug>) from `projectData` (js/projects.js).
// You shouldn't need to edit this file — change project info in projects.js instead.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof projectData === "undefined") {
    console.error("projectData is not defined. Ensure projects.js is loaded before project-page.js.");
    return;
  }

  // Which section each project list belongs to on the home page
  const SECTIONS = {
    workbench: { label: "ON THE WORKBENCH", anchor: "work" },
    archive: { label: "ARCHIVE", anchor: "archive" },
    background_threads: { label: "BACKGROUND THREADS", anchor: "background-threads" }
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // --- Flatten all projects across all categories in display order ---
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = (params.get("id") || "").toLowerCase();

  const orderedKeys = ["workbench", "archive", "background_threads"];
  Object.keys(projectData).forEach((key) => {
    if (!orderedKeys.includes(key)) orderedKeys.push(key);
  });

  const allProjects = [];
  orderedKeys.forEach((key) => {
    (projectData[key] || []).forEach((item) => {
      allProjects.push({ item, sectionKey: key });
    });
  });

  const currentIndex = allProjects.findIndex(
    (entry) => (entry.item.slug || "").toLowerCase() === requestedSlug
  );
  const currentEntry = currentIndex >= 0 ? allProjects[currentIndex] : null;
  const project = currentEntry ? currentEntry.item : null;
  const sectionKey = currentEntry ? currentEntry.sectionKey : null;

  const main = document.getElementById("project-main");
  const notFound = document.getElementById("project-not-found");

  if (!project) {
    if (main) main.hidden = true;
    if (notFound) notFound.hidden = false;
    document.title = "SIGNAL LOST // DARK 3RD DIMENSION";
    return;
  }

  const section = SECTIONS[sectionKey] || { label: "PROJECTS", anchor: "work" };

  // --- Header & Category Hologram Projector ---
  document.title = `${project.title.toUpperCase()} // DARK 3RD DIMENSION`;
  setText(
    "project-section",
    `// FILE ${String(currentIndex + 1).padStart(2, "0")} / ${String(allProjects.length).padStart(2, "0")}`
  );
  setText("project-id", `// ${project.id}`);
  setText("project-status", `// STATUS: ${project.status}`);
  setText("project-title", project.title);

  setText("project-category-name", section.label);
  const categoryLink = document.getElementById("project-category-link");
  if (categoryLink) categoryLink.href = `index.html#${section.anchor}`;
  const categoryHoloUnit = document.getElementById("category-holo-unit");
  if (categoryHoloUnit) categoryHoloUnit.setAttribute("data-category", sectionKey);

  const backLink = document.getElementById("project-back");
  if (backLink) backLink.href = `index.html#${section.anchor}`;

  // --- Description (blank lines become separate paragraphs; `[word]` uses `project.text_links`) ---
  const descEl = document.getElementById("project-description");
  if (descEl) {
    const linkUsage = {};
    const formatText = (para) =>
      window.D3DText
        ? window.D3DText.formatInlineLinks(para, project.text_links, linkUsage)
        : escapeHtml(para);

    descEl.innerHTML = String(project.description || "")
      .split(/\n\s*\n/)
      .map((para) => para.trim())
      .filter(Boolean)
      .map((para) => `<p>${formatText(para).replace(/\n/g, "<br>")}</p>`)
      .join("");
  }

  // --- Links ---
  const linksEl = document.getElementById("project-links");
  const links = (project.links || []).filter((link) => link && link.url);
  if (linksEl) {
    if (links.length) {
      linksEl.innerHTML = links
        .map((link, index) => {
          const isExternal = /^https?:\/\//i.test(link.url);
          const variant = index === 0 ? "primary" : "ghost";
          const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `<a class="btn holo-btn ${variant}" href="${escapeHtml(link.url)}"${target}><span class="holo-btn-text">${escapeHtml(link.label || "Open link")}</span></a>`;
        })
        .join("");
    } else {
      linksEl.innerHTML = `<p class="project-no-links">// NO PUBLIC LINKS YET</p>`;
    }
  }

  // --- Image gallery ---
  const images = getImageSources(project);
  const gallery = document.getElementById("project-gallery");
  const mainImg = document.getElementById("gallery-main-img");
  const mainLink = document.getElementById("gallery-main-link");
  const thumbs = document.getElementById("gallery-thumbs");
  const counter = document.getElementById("gallery-counter");

  if (!images.length) {
    if (gallery) gallery.hidden = true;
  } else {
    let current = 0;

    const show = (index, withGlitch = true) => {
      current = (index + images.length) % images.length;
      const src = images[current];
      mainImg.src = src;
      mainImg.alt = `${project.title} image ${current + 1} of ${images.length}`;
      if (mainLink) mainLink.href = src;
      if (counter) counter.textContent = `IMG ${String(current + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

      thumbs?.querySelectorAll(".gallery-thumb").forEach((btn, i) => {
        btn.classList.toggle("active", i === current);
        btn.setAttribute("aria-current", i === current ? "true" : "false");
      });

      if (withGlitch) {
        mainImg.classList.remove("glitch");
        void mainImg.offsetWidth; // restart animation
        mainImg.classList.add("glitch");
        window.D3DSound?.play("change", { volume: 0.35, cooldown: 150 });
      }
    };

    if (thumbs) {
      if (images.length > 1) {
        thumbs.innerHTML = images
          .map(
            (src, i) =>
              `<button type="button" class="gallery-thumb" data-index="${i}" aria-label="Show image ${i + 1}">
                <img src="${escapeHtml(src)}" alt="" loading="lazy">
              </button>`
          )
          .join("");
        thumbs.addEventListener("click", (e) => {
          const btn = e.target.closest(".gallery-thumb");
          if (btn) show(Number(btn.dataset.index));
        });
      } else {
        thumbs.hidden = true;
      }
    }

    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    if (images.length > 1) {
      prevBtn?.addEventListener("click", () => show(current - 1));
      nextBtn?.addEventListener("click", () => show(current + 1));
      document.addEventListener("keydown", (e) => {
        if (e.target.closest("input, textarea")) return;
        if (e.key === "ArrowLeft") show(current - 1);
        if (e.key === "ArrowRight") show(current + 1);
      });
    } else {
      if (prevBtn) prevBtn.hidden = true;
      if (nextBtn) nextBtn.hidden = true;
    }

    show(0, false);
  }

  // --- Previous / next project across ALL categories ---
  const pager = document.getElementById("project-pager");
  if (pager && allProjects.length > 1) {
    const prev = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
    const next = allProjects[(currentIndex + 1) % allProjects.length];
    const prevSection = SECTIONS[prev.sectionKey] || { label: "PROJECTS" };
    const nextSection = SECTIONS[next.sectionKey] || { label: "PROJECTS" };
    pager.innerHTML = `
      <a class="pager-link prev" href="project.html?id=${encodeURIComponent(prev.item.slug)}">
        <span class="pager-dir">&lt; PREVIOUS // ${escapeHtml(prevSection.label)}</span>
        <span class="pager-title">${escapeHtml(prev.item.title)}</span>
      </a>
      <a class="pager-link next" href="project.html?id=${encodeURIComponent(next.item.slug)}">
        <span class="pager-dir">${escapeHtml(nextSection.label)} // NEXT &gt;</span>
        <span class="pager-title">${escapeHtml(next.item.title)}</span>
      </a>`;
  } else if (pager) {
    pager.hidden = true;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function getImageSources(item) {
    if (item.counts && item.image_folder) {
      const folder = item.image_folder.endsWith("/") ? item.image_folder : item.image_folder + "/";
      const list = [];
      Object.keys(item.counts).forEach((ext) => {
        for (let i = 1; i <= item.counts[ext]; i++) list.push(`${folder}${i}.${ext}`);
      });
      return list;
    }
    return Array.isArray(item.images) ? item.images : [];
  }
});
