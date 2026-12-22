// ==========================================================================
//  ABOUT ME / CREATOR DATA PAGE TEXT
//  Edit the text in this file to update about.html.
//
//  Tips:
//  - Text goes between the `backticks`, so apostrophes like I'm are fine.
//  - Each item in "paragraphs" is shown as its own paragraph.
//  - Inline links: wrap `[word]` (or `[word|key]`) in any paragraph, printer
//    description, or spec text, and add `"text_links": { "word": "https://..." }`
//    on that section (or at the top level of `aboutData`).
//  - To add a new section, printer, or spec, copy an existing block
//    { ... } and paste it after a comma.
//  - Sections are numbered automatically (SECTOR 01, 02, ...).
// ==========================================================================

const aboutData = {
  "classification": `D3D_OPERATOR_PROFILE`,
  "status": `ONLINE AND LOCAL`,

  "title": `Creator Data`,
  "subtitle": `The architect behind the hardware`,

  "sections": [
    {
      "heading": `Overview`,
      "paragraphs": [
        `Operating at the intersection of parametric design and embedded firmware, I am a product designer and maker focused on translating digital geometry into functional reality.`,
        `If a system requires CAD, Python automation, or melting engineering-grade plastics, it falls within my parameters.`
      ]
    },
    {
      "heading": `The Architecture`,
      "paragraphs": [
        `My workbench runs on an offline-first infrastructure. I do not rely on external tethers or cloud processing.`,
        `Solutions are built locally, governed by strict data sovereignty, and engineered from the ground up to ensure absolute control over the hardware stack.`
      ]
    },
    {
      "heading": `Fabrication Fleet`,
      "paragraphs": [
        `Physical manufacturing is driven by a self-built, open-source 3D printing ecosystem calibrated for high-temperature materials like ABS and ASA, while still handling more basic materials like PLA and PETG.`
      ],
      // Printer cards
      "fleet": [
        {
          "unit": `UNIT 01`,
          "name": `"Metagross"`,
          "description": `A heavily stylised Voron V2.4 (350mm), capable of printing PLA, PETG, ABS, ASA, PC, and Nylon.`
        },
        {
          "unit": `UNIT 02`,
          "name": `"Mewtwo"`,
          "description": `A compact, fully enclosed Voron V0.2 designed for rapid prototyping and high-speed iterative design, capable of printing ABS, ASA, PC and Nylon.`
        },
        {
          "unit": `UNIT 03`,
          "name": `"Arbok"`,
          "description": `An original Anycubic Kobra reserved for TPU printing. It is planned as the base for a Voron Switchwire conversion and is currently capable of printing PLA, PETG, and TPU.`
        }
      ]
    },
    {
      "heading": `Compute & Bench Tools`,
      "paragraphs": [
        `The central command hub is a custom-engineered local compute station built for heavy parametric rendering, code compilation, and offline AI execution.`
      ],
      // Labelled spec boxes
      "specs": [
        {
          "label": `Core Processing`,
          "text": `Custom-built AMD Ryzen 9 9900X rig with 96GB DDR5 and a Radeon RX 9060 XT 16GB GPU on an MSI MAG X870E TOMAHAWK motherboard, with water cooling.`
        },
        {
          "label": `Digital Stack`,
          "text": `Autodesk Fusion 360 and OpenSCAD for parametric modelling; Blender for mesh editing; C/C++ and Python for firmware deployment; and several IDEs plus OrcaSlicer for print prep.`
        }
      ]
    }
  ]
};

