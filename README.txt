Paperplane PDF studio

Start: open index.html in Firefox or Chrome. An internet connection is needed to load PDF.js from cdnjs and pdf-lib from unpkg. Your PDF is read and edited in the browser; this project has no upload server.


Choose a PDF or try the sample. Select a text line to change it in the inspector. Add text by clicking the page; drag to highlight or white out an area. Use the page list, zoom controls and Undo. Download PDF writes a new copy.

Important limits: text replacement and whiteout place a white cover over the original content; they do not erase it. Do not use them for redaction. Replacement works best on white backgrounds and uses Helvetica rather than the original font. Scanned PDFs have no selectable text here; OCR is not included. Complex layouts, rotated text, unusual fonts and non-Latin characters may not reproduce correctly. Password-protected PDFs are not supported.

Tech: index.html with theme.css, theme.js and favicon.svg using PDF.js 3.11.174 for rendering and text geometry and pdf-lib 1.17.1 for export. The original document is not overwritten.

Appearance: use the Dark/Light button in the header. Your choice is remembered in this browser. Keep the files together in the Paperplane PDF folder.
Redaction: Choose Redact and drag around the entire sensitive area, including its edges. Mark every affected page, then download. Black marks are previews until export. Download creates a new image-only PDF with marks burned into the page pixels; the original file is unchanged. All pages lose selectable and searchable text, links, forms, layers and original metadata, and the file may be larger. Review every page and the downloaded copy before sharing. Whiteout and text replacement are not redaction. Keep redaction.js with the other files.

Pages: Select a page in the list and open Pages to rotate, duplicate, move, insert a blank page, delete, extract, or append another PDF. Undo pages reverses up to 10 page actions. Organize before annotating; if edits or redaction marks exist, download and reopen that copy first. Page changes remain local until downloaded. Copying pages may not preserve document-level forms, links, or bookmarks; review the output. Keep pages.js with the other files.