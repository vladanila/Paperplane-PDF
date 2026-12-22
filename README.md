# Paperplane

**A browser-based PDF studio for everyday edits.**

Edit text, annotate pages, organize documents and create redacted copies in your browser.

[Open Paperplane](https://vladanila.github.io/Paperplane-PDF/) · [Getting started](#getting-started) · [Redaction and limitations](#redaction-and-limitations)

---

## What you can do

| Tool | What it does |
| --- | --- |
| Edit and annotate | Select a text line to replace it, add text, highlight or white out an area. Use zoom and Undo as you work. |
| Organize pages | Rotate, duplicate, move, insert a blank page, delete or extract a page, and append another PDF. |
| Redact | Mark sensitive areas and export an image-only copy with the marks burned into the pages. |
| Appearance | Switch between dark and light themes; your choice is remembered in the browser. |

## Getting started

**1. Open a document.** Visit the live app, then choose a PDF or try the sample.

**2. Make your changes.** Choose a page and a tool. Select text to edit it in the inspector, click to add text, or drag to mark an area.

**3. Download a copy.** Select **Download PDF** when ready. The original file is not overwritten.

**Run locally:** Download the repository, keep the files together and open `index.html` in Firefox or Chrome. An internet connection is needed to load PDF.js from cdnjs and pdf-lib from unpkg.

## Redaction and limitations

**Text replacement and whiteout are not redaction.** They place a white cover over the original content rather than removing it. Do not use them to hide sensitive information.

### Redacting content

Choose **Redact** and drag around the entire sensitive area, including its edges. Mark every affected page, then download. Black marks are previews until export.

A redaction export flattens all pages into a new image-only PDF with the marks burned into the pixels. Selectable and searchable text, links, forms, layers and original metadata are not retained, and the file may be larger. The original remains unchanged. Review every page and the downloaded copy before sharing.

### Editing and page handling

Text replacement works best on white backgrounds and uses Helvetica rather than the original font. Scanned PDFs have no selectable text here; OCR is not included. Complex layouts, rotated text, unusual fonts and non-Latin characters may not reproduce correctly. Password-protected PDFs are not supported.

Organize pages before annotating. If edits or redaction marks exist, download and reopen the copy first. Page Undo reverses up to 10 page actions. Copied pages may not preserve document-level forms, links or bookmarks, so review the output.

## How it works

Paperplane is a static app: PDF content is read and edited in the browser, and the project has no upload server. It uses PDF.js 3.11.174 for rendering and text geometry and pdf-lib 1.17.1 for PDF export. The libraries are loaded from CDNs.

## Project structure

`index.html` contains the interface and editor. `pages.js` provides page tools, while `redaction.js` handles flattened redaction export. `theme.css` and `theme.js` control appearance; `favicon.svg` is the brandmark. `icons.js` adds inline button icons.