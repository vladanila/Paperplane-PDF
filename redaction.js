(() => { const style = document.createElement('style'); style.textContent = '.edit-box.redact{background:#111!important;border:1px solid #111!important;opacity:1!important}.edit-box.redact.selected{outline:2px solid #5687ff;outline-offset:2px}'; document.head.appendChild(style); const button = document.createElement('button'); button.className = 'tool'; button.dataset.tool = 'redact'; button.textContent = '▣ Redact'; document.querySelector('[data-tool="whiteout"]').after(button); button.onclick = () => setTool('redact'); const originalInspect = inspectSelection; inspectSelection = function() { if (selected && selected.kind === 'redact') { panel.innerHTML = '<div class="section-label">Inspector</div><h2>Redaction marked</h2><p>This black area is a preview. Download to apply it to a new flattened PDF.</p><p class="hint">Cover the entire sensitive content, including edges. Review every page and the downloaded copy before sharing.</p><button id="removeRedaction" class="btn">Remove mark</button>'; $('removeRedaction').onclick = () => { snapshot(); edits = edits.filter(e => e !== selected); selected = null; paint(); inspectSelection(); }; return; } if (!selected && tool === 'redact') { panel.innerHTML = '<div class="section-label">Inspector</div><h2>Redact</h2><p>Drag over an entire sensitive area. Add marks on every page that needs them, then download.</p><p class="hint">Download creates a new image-only PDF with black pixels burned in. All pages lose selectable text, links, forms and original metadata. It may be larger. Review the output before sharing. Whiteout and text edits are not redaction.</p>'; return; } originalInspect(); }; const normalDownload = $('download').onclick;
$('download').onclick = async function(ev) {
    if (!edits.some(e => e.kind === 'redact')) return normalDownload.call(this, ev);
    if (!doc || !libraries()) return;
    const work = JSON.parse(JSON.stringify(edits)), sourceDoc = doc, source = bytes.slice(), name = filename;
    $('download').disabled = true;
    try {
        message('Preparing a flattened redacted copy...');
        const intermediate = await PDFLib.PDFDocument.load(source), font = await intermediate.embedFont(PDFLib.StandardFonts.Helvetica);
        for (const e of work) {
            if (e.kind === 'redact') continue;
            const p = intermediate.getPage(e.page - 1), vp = (await sourceDoc.getPage(e.page)).getViewport({scale: 1});
            const a = vp.convertToPdfPoint(e.x, e.y), b = vp.convertToPdfPoint(e.x + e.w, e.y + e.h + (e.kind === 'replace' ? e.size * .3 : 0));
            const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]), w = Math.abs(a[0] - b[0]), h = Math.abs(a[1] - b[1]);
            if (e.kind === 'replace' || e.kind === 'whiteout') p.drawRectangle({x, y, width:w, height:h, color:PDFLib.rgb(1,1,1)});
            if (e.kind === 'highlight') p.drawRectangle({x, y, width:w, height:h, color:PDFLib.rgb(1,.9,.3), opacity:.45});
            if ((e.kind === 'text' || e.kind === 'replace') && e.text) { const pos = vp.convertToPdfPoint(e.x, e.y + e.size * .85); p.drawText(e.text, {x:pos[0], y:pos[1], size:e.size, font, color:rgbFromHex(e.color), lineHeight:e.size * 1.2, rotate:PDFLib.degrees(p.getRotation().angle)}); }
            }
            const rasterDoc = await pdfjsLib.getDocument({data:(await intermediate.save()).slice()}).promise;
            const clean = await PDFLib.PDFDocument.create();
            for (let n = 1; n <= rasterDoc.numPages; n++) {
                const pageImage = await rasterDoc.getPage(n), base = pageImage.getViewport({scale:1}), original = (await sourceDoc.getPage(n)).getViewport({scale:1});
                if (Math.abs(base.width - original.width) > .01 || Math.abs(base.height - original.height) > .01) throw new Error('Page geometry changed');
                const factor = Math.min(2, 8192 / Math.max(base.width, base.height), Math.sqrt(16000000 / (base.width * base.height)));
                if (!Number.isFinite(factor) || factor < .5) throw new Error('Page too large to flatten safely');
                const view = pageImage.getViewport({scale:factor}), c = document.createElement('canvas');
                c.width = Math.ceil(view.width); c.height = Math.ceil(view.height);
                const ctx = c.getContext('2d', {alpha:false}); if (!ctx) throw new Error('Canvas unavailable');
                await pageImage.render({canvasContext:ctx, viewport:view}).promise;
                if (work.some(r => r.kind === 'redact' && (!Number.isInteger(r.page) || r.page < 1 || r.page > rasterDoc.numPages))) throw new Error('Invalid redaction page');
                ctx.fillStyle = '#000';
                for (const r of work.filter(e => e.kind === 'redact' && e.page === n)) {
                    if (![r.x, r.y, r.w, r.h].every(Number.isFinite) || r.x < 0 || r.y < 0 || r.w <= 0 || r.h <= 0 || r.x + r.w > base.width + .01 || r.y + r.h > base.height + .01) throw new Error('Invalid redaction bounds');
                    const x = Math.max(0, Math.floor(r.x * factor) - 2), y = Math.max(0, Math.floor(r.y * factor) - 2);
                    const right = Math.min(c.width, Math.ceil((r.x + r.w) * factor) + 2), bottom = Math.min(c.height, Math.ceil((r.y + r.h) * factor) + 2);
                    ctx.fillRect(x, y, right - x, bottom - y);
                }
                const png = await new Promise(resolve => c.toBlob(resolve, 'image/png')); if (!png) throw new Error('Image encoding failed');
                const image = await clean.embedPng(await png.arrayBuffer());
                clean.addPage([base.width, base.height]).drawImage(image, {x:0, y:0, width:base.width, height:base.height});
                c.width = 1; c.height = 1;
            }
            await rasterDoc.destroy();
            const result = await clean.save(), url = URL.createObjectURL(new Blob([result], {type:'application/pdf'})), a = document.createElement('a');
            a.href = url; a.download = name.replace(/\.pdf$/i, '') + '-redacted.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 60000);
            message('Redacted copy ready. Review it before sharing.');
        } catch (err) { console.error(err); message('Redaction failed. No file was saved. Try a smaller, unprotected PDF.'); }
        finally { $('download').disabled = false; }
    };
})();