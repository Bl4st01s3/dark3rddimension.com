/**
 * This file is purely for reference and examples. It is not loaded by the website.
 * Use these examples as a template for adding new projects to `projects.js`.
 */

const projectDataExamples = {
  "workbench": [
    // EXAMPLE 1: Multi-line description, inline text links, image folder with counts, and link buttons
    // This is the most complete setup:
    // - `slug` is the web address ID used by `project.html?id=<slug>` (lowercase, dashes, no spaces).
    // - Backticks (`) are required around `description` when it spans multiple lines.
    // - `text_links` turns `[word]` or `[group of words]` inside `description` into glowing inline hyperlinks.
    //   If you use `[here]` multiple times, either list its URLs in order (`"here": ["url1", "url2"]`)
    //   OR give each one a name like `[here|mirror]` -> `"mirror": "url"`.
    // - `image_folder` and `counts` automatically load numbered images (1.jpg, 2.jpg, 1.png).
    // - `links` holds `{ "label": "...", "url": "..." }` objects separated by commas for the buttons at the bottom.
    {
      "slug": "complex-project-example",
      "id": "EX 01",
      "title": "Complex Project Example",
      "description": `This is a description that
spans multiple lines. Find the 3D files [here], the source code [here], or another resource [here|mirror].

You MUST use backticks (\`) instead of normal quotes (" or ') to enclose this string,
otherwise the JavaScript will break and the page will be blank!`,
      "status": "LIVE",
      "image_folder": "assets/ComplexProject",
      "counts": {
        "jpg": 2, // This will look for 1.jpg and 2.jpg
        "png": 1  // This will look for 1.png
      },
      "text_links": {
        "here": [
          "https://example.com/files",
          "https://example.com/code"
        ],
        "mirror": "https://example.com/mirror"
      },
      "links": [
        // Add `"download": true` so this link & project also show up on downloads.html
        {
          "label": "Download Files",
          "url": "https://example.com/download",
          "download": true
        },
        // Leave `"download": true` off for reference-only links (detail page only)
        {
          "label": "GitHub Repo",
          "url": "https://github.com/example/repo"
        }
      ]
    },

    // EXAMPLE 2: Single-line description, explicit images array, and a single link
    // If your description is just one line, you can use standard double quotes (").
    // If you only have one link, put one `{ "label": "...", "url": "..." }` block inside `links`.
    {
      "slug": "simple-project-example",
      "id": "EX 02",
      "title": "Simple Project Example",
      "description": "This is a simple single-line description.",
      "status": "IN PROGRESS",
      "images": [
        "assets/SimpleProject/main.jpg",
        "assets/SimpleProject/alt.png"
      ],
      "links": [
        {
          "label": "Project Link",
          "url": "https://example.com/project"
        }
      ]
    },

    // EXAMPLE 3: No images and no links yet
    // If a project doesn't have images or public links yet, omit image fields and set `"links": []`.
    {
      "slug": "text-only-project",
      "id": "EX 03",
      "title": "Text Only Project",
      "description": "This project has no images or links yet. The system will handle it gracefully.",
      "status": "STANDBY",
      "links": []
    }
  ]
};
