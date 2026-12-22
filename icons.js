(() => {
const icons = {
upload: '<path d="M12 16V4m-4 4 4-4 4 4M4 17v3h16v-3"/>',
file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
open: '<path d="M3 6h7l2 2h9l-2 10H3zM3 6v12"/>',
download: '<path d="M12 4v11m-4-4 4 4 4-4M4 17v3h16v-3"/>',
select: '<path d="M5 3l13 9-6 1-3 6z"/>',
text: '<path d="M4 5h16M12 5v14M8 19h8"/>',
highlight: '<path d="m4 17 9-9 4 4-9 9H4zM13 8l2-2a2 2 0 0 1 3 3l-1 3M3 21h18"/>',
eraser: '<path d="m3 15 8-8a3 3 0 0 1 4 0l5 5-8 8H8zM7 11l6 6M12 20h9"/>',
redact: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 12h10" stroke-width="4"/>',
pages: '<rect x="7" y="5" width="12" height="15" rx="1"/><path d="M4 16V3h11"/>',
undo: '<path d="M9 7 5 11l4 4M5 11h8a6 6 0 0 1 6 6"/>',
zin: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6M10 7v6"/>',
zout: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6"/>',
rotate: '<path d="M20 8V4l-3 3a8 8 0 1 0 3 7M20 4v5h-5"/>',
copy: '<rect x="8" y="7" width="11" height="14" rx="1"/><path d="M5 17H4V3h11v1"/>',
up: '<path d="M12 20V4M6 10l6-6 6 6"/>',
down: '<path d="M12 4v16M6 14l6 6 6-6"/>',
addfile: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 14h6M12 11v6"/>',
trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
extract: '<path d="M6 3h8l4 4v5M14 3v5h4M6 3v18h8M13 17h8m-3-3 3 3-3 3"/>',
close: '<path d="M5 5l14 14M19 5 5 19"/>'
};
const style = document.createElement('style');
style.textContent = '.has-button-icon{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}.button-icon{width:16px;height:16px;flex:none;display:block;pointer-events:none}#pageTools .pt-grid .has-button-icon{justify-content:flex-start;white-space:normal;text-align:left}';
document.head.append(style);
function decorate(selector, icon, label, accessibleLabel) {
document.querySelectorAll(selector).forEach(button => {
if (button.dataset.iconReady) return;
button.dataset.iconReady = 'true';
button.classList.add('has-button-icon');
button.textContent = label;
if (accessibleLabel) { button.setAttribute('aria-label', accessibleLabel); button.title = accessibleLabel; }
button.insertAdjacentHTML('afterbegin', '<svg class="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + icons[icon] + '</svg>');
});
}
const specs = [
['#choose','upload','Choose file'],['#sample','file','Try a sample document'],['#openAnother','open','Open PDF'],['#download','download','Download PDF'],
['[data-tool="select"]','select','Select text'],['[data-tool="text"]','text','Add text'],['[data-tool="highlight"]','highlight','Highlight'],
['[data-tool="whiteout"]','eraser','Whiteout'],['[data-tool="redact"]','redact','Redact'],['[aria-controls="pageTools"]','pages','Pages'],
['#undo','undo','Undo'],['#minus','zout','','Zoom out'],['#plus','zin','','Zoom in'],['#pageTools .pt-close','close','Close'],
['[data-pt="rotate"]','rotate','Rotate right'],['[data-pt="duplicate"]','copy','Duplicate'],['[data-pt="earlier"]','up','Move earlier'],
['[data-pt="later"]','down','Move later'],['[data-pt="blank"]','addfile','Insert blank'],['[data-pt="delete"]','trash','Delete page'],
['[data-pt="extract"]','extract','Extract page'],['[data-pt="append"]','addfile','Append PDF'],['[data-pt="undo"]','undo','Undo pages']
];
specs.forEach(args => decorate(...args));
const paintInspector = () => { decorate('#removeEdit','trash','Remove item'); decorate('#removeRedaction','trash','Remove mark'); };
paintInspector();
new MutationObserver(paintInspector).observe(document.getElementById('inspector'), { childList: true, subtree: true });
})();