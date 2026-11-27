window.__ModuleLoader__.load({
	id: "dsh-workbench-panel",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region \0dsh-css:/home/runner/work/dsh-workbench-panel/dsh-workbench-panel/src/client/panel.module.css.mjs
		const css = "/* ==== local patch css: git chip (v8) ==== */.__dwb-git{flex:0 1 auto;min-width:0;max-width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-caption,#8a8a8a);font-size:11px;line-height:1.5;padding:1px 6px;border:1px solid var(--dsw-alias-border-l2,#80808059);border-radius:6px;background:var(--dsw-alias-fill-l2,#ffffff0d)}.__dwb-git[title='']{display:none}/* ==== end css (v8) ==== *//* ==== local patch css: toast (v6) ==== */.__dwb-toast{position:absolute;left:50%;bottom:14px;transform:translate(-50%,8px);opacity:0;pointer-events:none;transition:opacity .16s ease,transform .16s ease;background:#0f1115;color:#f2f4f8;border:1px solid #ffffff26;border-radius:999px;padding:5px 12px;font-size:11.5px;line-height:1;white-space:nowrap;z-index:9;box-shadow:0 6px 18px #00000040}.__dwb-toast[data-on]{opacity:1;transform:translate(-50%,0)}body:not([data-ds-dark-theme]) .__dwb-toast{background:#ffffff;color:#1f2328;border-color:#0000001f}/* ==== end css (v6) ==== *//* ==== local patch css: find & select (v5) ==== */.__dwb-find{margin-left:auto;display:flex;align-items:center;gap:4px;flex:0 0 auto}.__dwb-find-input{width:150px;height:24px;padding:0 8px;font:inherit;font-size:11.5px;color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-fill-l2,#ffffff14);border:1px solid var(--dsw-alias-border-l2,#80808059);border-radius:7px;outline:none}.__dwb-find-input::placeholder{color:var(--dsw-alias-label-caption,#8a8a8a)}.__dwb-find-input:focus{border-color:var(--dsw-alias-state-business-primary,#4176e6)}.__dwb-find-count{min-width:34px;text-align:right;color:var(--dsw-alias-label-caption,#8a8a8a);font-size:11px;font-variant-numeric:tabular-nums}.__dwb-find-btn{width:22px;height:22px;padding:0;color:var(--dsw-alias-label-secondary,#9a9a9a);background:0 0;border:1px solid var(--dsw-alias-border-l2,#80808059);border-radius:6px;font:inherit;font-size:12px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.__dwb-find-btn:hover{color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#ffffff10)}mark.__dwb-hit{background:#f5c54259;color:inherit;border-radius:2px}mark.__dwb-hit-on{background:#ffb86b;color:#181818;box-shadow:0 0 0 1px #ffb86b80}body[data-ds-dark-theme] mark.__dwb-hit{background:#f5c54240}body[data-ds-dark-theme] mark.__dwb-hit-on{background:#ffb86b;color:#181818}select[class*='dwb-sel']{color-scheme:light;min-width:0;max-width:100%;height:28px;flex:1 1 auto;padding:0 8px;color:var(--dsw-alias-label-primary,#1f2328);background:var(--dsw-alias-fill-l2,#f2f3f5);border:1px solid var(--dsw-alias-border-l2,#80808059);border-radius:8px;font:inherit;font-size:12px;outline:none;cursor:pointer}select[class*='dwb-sel']:hover{border-color:var(--dsw-alias-border-l1,#808080a0)}select[class*='dwb-sel']:focus-visible{border-color:var(--dsw-alias-state-business-primary,#4176e6)}select[class*='dwb-sel'] option{color:#1f2328;background:#fff}body[data-ds-dark-theme] select[class*='dwb-sel']{color-scheme:dark;color:var(--dsw-alias-label-primary,#e8e8e8);background:#24262b}body[data-ds-dark-theme] select[class*='dwb-sel'] option{color:#e8e8e8;background:#24262b}/* ==== end css (v5) ==== */.__dwb-chrome-grip{position:absolute;top:0;bottom:0;left:0;width:8px;cursor:col-resize;z-index:6;background:transparent}__dwb-chrome-grip-h{position:absolute;left:0;right:0;bottom:0;height:8px;cursor:row-resize;z-index:6;background:transparent}__dwb-chrome-grip:hover,__dwb-chrome-grip-h:hover{background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#2f6feb) 45%,transparent)}[data-dwb-w]{width:var(--__dwb-w,384px)!important}[data-dwb-dragging]{transition:none!important;will-change:transform}[data-dwb-resizing]{transition:none!important;will-change:width,height}.dwb-tok-com{color:#9aa2ad;font-style:italic}.dwb-tok-str{color:#3f8f4f}.dwb-tok-num{color:#a8621b}.dwb-tok-kw{color:#9b3fb0}.dwb-tok-lit{color:#a8621b}.dwb-tok-fn{color:#2f6feb}.dwb-tok-type{color:#b07a00}.dwb-tok-tag{color:#c0392b}.dwb-tok-attr{color:#b07a00}.dwb-tok-prop{color:#2f6feb}body[data-ds-dark-theme] .dwb-tok-com{color:#6b7280}body[data-ds-dark-theme] .dwb-tok-str{color:#98c379}body[data-ds-dark-theme] .dwb-tok-num{color:#d19a66}body[data-ds-dark-theme] .dwb-tok-kw{color:#c678dd}body[data-ds-dark-theme] .dwb-tok-lit{color:#d19a66}body[data-ds-dark-theme] .dwb-tok-fn{color:#61afef}body[data-ds-dark-theme] .dwb-tok-type{color:#e5c07b}body[data-ds-dark-theme] .dwb-tok-tag{color:#e06c75}body[data-ds-dark-theme] .dwb-tok-attr{color:#d19a66}body[data-ds-dark-theme] .dwb-tok-prop{color:#61afef}._8LSg3W_dwb-layer{z-index:100;pointer-events:none;position:fixed;inset:0}._8LSg3W_dwb-popup{background:var(--dsw-alias-bg-layer-2,#262626);border:1px solid var(--dsw-alias-border-inverted,#80808047);width:384px;box-shadow:var(--dsw-shadow-lv3,0 12px 32px #00000059);color:var(--dsw-alias-label-primary,#e8e8e8);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2,#80808066);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2,#80808099);pointer-events:auto;opacity:0;transform-origin:100% 0;border-radius:16px;flex-direction:column;font:13px/1.45 -apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Microsoft YaHei,sans-serif;transition:opacity .18s,transform .18s,width .22s;display:flex;position:fixed;right:32px;overflow:hidden;transform:translateY(-8px)scale(.98)}._8LSg3W_dwb-popup-on{opacity:1;transform:translateY(0)scale(1)}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-popup{transition:none}}._8LSg3W_dwb-popup ._8LSg3W_dwb-panel{width:auto;height:auto;min-height:0;box-shadow:none;pointer-events:auto;border:0;border-radius:0;flex:1;position:static;top:auto;bottom:auto;right:auto}._8LSg3W_dwb-hicon{border:1px solid var(--dsw-alias-border-l2,#80808059);height:32px;color:var(--dsw-alias-label-primary,#e8e8e8);cursor:pointer;background:0 0;border-radius:18px;flex:none;justify-content:center;align-items:center;gap:4px;padding:6px 12px;font-size:13px;font-weight:400;line-height:20px;display:inline-flex}._8LSg3W_dwb-hicon span,._8LSg3W_dwb-hicon svg{flex:none}._8LSg3W_dwb-hicon span{white-space:nowrap}._8LSg3W_dwb-hicon:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-hicon-on{color:var(--dsw-alias-state-business-primary,#4176e6);border-color:#4176e680}._8LSg3W_dwb-panel{pointer-events:auto;background:var(--dsw-alias-bg-layer-2,#262626);border:0;border-left:1px solid var(--dsw-alias-border-inverted,#80808047);width:384px;height:calc(100dvh - 96px);min-height:320px;box-shadow:var(--dsw-shadow-lv3,0 12px 32px #00000040);color:var(--dsw-alias-label-primary,#e8e8e8);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2,#80808066);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2,#80808099);border-radius:0 0 0 20px;flex-direction:column;font:13px/1.45 -apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Microsoft YaHei,sans-serif;display:flex;position:fixed;top:0;bottom:auto;right:0;overflow:hidden}._8LSg3W_dwb-head{border-bottom:1px solid var(--dsw-alias-border-l3,#80808033);flex:none;align-items:center;gap:8px;padding:14px 16px 12px 18px;display:flex}._8LSg3W_dwb-head-ico{color:var(--dsw-alias-state-business-primary,#4176e6);flex:none;display:inline-flex}._8LSg3W_dwb-title{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;font-size:15px;font-weight:600;overflow:hidden}._8LSg3W_dwb-icobtn{color:var(--dsw-alias-label-secondary,#9a9a9a);cursor:pointer;background:0 0;border:0;border-radius:8px;flex:none;justify-content:center;align-items:center;width:28px;height:28px;display:inline-flex}._8LSg3W_dwb-icobtn:hover{background:var(--dsw-alias-interactive-bg-hover,#80808024);color:var(--dsw-alias-label-primary,#e8e8e8)}._8LSg3W_dwb-selrow{align-items:center;gap:8px;padding:12px 16px 4px;display:flex}._8LSg3W_dwb-sel,._8LSg3W_dwb-filter{min-width:0;height:30px;color:var(--dsw-alias-label-primary,#e8e8e8);border:1px solid var(--dsw-alias-border-l2,#80808059);font:inherit;background:0 0;border-radius:8px;outline:none;flex:1;padding:0 8px;font-size:12.5px}._8LSg3W_dwb-sel:focus-visible,._8LSg3W_dwb-filter:focus-visible{border-color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-filter::placeholder{color:var(--dsw-alias-label-caption,#8a8a8a)}._8LSg3W_dwb-filterrow{align-items:center;gap:6px;padding:0 16px 6px;display:flex}._8LSg3W_dwb-filter-clear{color:var(--dsw-alias-label-secondary,#9a9a9a);cursor:pointer;background:0 0;border:0;border-radius:6px;flex:none;justify-content:center;align-items:center;width:26px;height:26px;display:inline-flex}._8LSg3W_dwb-filter-clear:hover{color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-addbtn{border:1px solid var(--dsw-alias-border-l2,#80808059);height:30px;color:var(--dsw-alias-label-secondary,#9a9a9a);font:inherit;cursor:pointer;background:0 0;border-radius:8px;flex:none;align-items:center;gap:3px;padding:0 10px;font-size:12.5px;display:inline-flex}._8LSg3W_dwb-addbtn:hover{color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-hintline{color:var(--dsw-alias-label-caption,#8a8a8a);align-items:center;gap:6px;padding:0 18px 8px;font-size:11px;display:flex}._8LSg3W_dwb-tree{flex:1;padding:2px 6px 10px;overflow:auto}._8LSg3W_dwb-row{cursor:pointer;user-select:none;white-space:nowrap;text-align:left;width:100%;color:inherit;font:inherit;background:0 0;border:0;border-radius:10px;align-items:center;gap:7px;padding:4.5px 10px;display:flex}._8LSg3W_dwb-row:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-row-file{cursor:grab}._8LSg3W_dwb-row-file:active{cursor:grabbing}._8LSg3W_dwb-chev-slot{flex:none;justify-content:center;align-items:center;width:14px;display:inline-flex}._8LSg3W_dwb-chev{color:var(--dsw-alias-label-dimmed,#777);transition:transform .16s;display:inline-flex}._8LSg3W_dwb-chev-on{transform:rotate(90deg)}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-chev{transition:none}}._8LSg3W_dwb-ico{flex:none;justify-content:center;align-items:center;display:inline-flex}._8LSg3W_dwb-folder-svg{color:#dcb67a}._8LSg3W_dwb-name{text-overflow:ellipsis;flex:1;min-width:0;font-size:12.5px;overflow:hidden}._8LSg3W_dwb-row-dir ._8LSg3W_dwb-name{font-weight:600}._8LSg3W_dwb-row-sel{box-shadow:inset 2px 0 0 var(--dsw-alias-state-business-primary,#4176e6);background:#4176e629}._8LSg3W_dwb-row-sel:hover{background:#4176e63d}._8LSg3W_dwb-selbar{border-top:1px solid var(--dsw-alias-border-l3,#80808033);background:var(--dsw-alias-bg-layer-1,#222);flex:none;align-items:center;gap:8px;padding:8px 14px;display:flex}._8LSg3W_dwb-selbar-count{min-width:0;color:var(--dsw-alias-label-primary,#e8e8e8);font-variant-numeric:tabular-nums;flex:1;font-size:12px}._8LSg3W_dwb-pager-btn{border:1px solid var(--dsw-alias-border-l2,#80808059);width:24px;height:24px;color:var(--dsw-alias-label-secondary,#9a9a9a);font:inherit;cursor:pointer;background:0 0;border-radius:8px;flex:none;justify-content:center;align-items:center;font-size:14px;line-height:1;display:inline-flex}._8LSg3W_dwb-pager-btn:hover:not(:disabled){color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-pager-btn:disabled{opacity:.4;cursor:not-allowed}._8LSg3W_dwb-size{color:var(--dsw-alias-label-caption,#8a8a8a);font-variant-numeric:tabular-nums;flex:none;padding-left:6px;font-size:11px}._8LSg3W_dwb-file-ico-btn{cursor:pointer;color:inherit;background:0 0;border:0;border-radius:6px;flex:none;justify-content:center;align-items:center;padding:2px;transition:background .12s;display:inline-flex}._8LSg3W_dwb-file-ico-btn:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-file-ico-btn:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:-2px}._8LSg3W_dwb-preview-btn{cursor:pointer;width:26px;height:26px;color:var(--dsw-alias-label-secondary,#9a9a9a);background:0 0;border:0;border-radius:6px;flex:none;justify-content:center;align-items:center;transition:background .12s,color .12s;display:inline-flex}._8LSg3W_dwb-preview-btn:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f);color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-preview-btn-on{color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-preview-btn:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:-2px}._8LSg3W_dwb-row-active{background:#4176e614}._8LSg3W_dwb-row-active:hover{background:#4176e624}._8LSg3W_dwb-row-preview-dot{background:var(--dsw-alias-state-business-primary,#4176e6);border-radius:50%;flex:none;width:6px;height:6px;margin-left:4px}._8LSg3W_dwb-note{color:var(--dsw-alias-label-caption,#8a8a8a);align-items:center;gap:8px;padding:6px 16px;font-size:12px;display:flex}._8LSg3W_dwb-note-err{color:var(--dsw-alias-state-error-primary,#e5484d)}._8LSg3W_dwb-spin{border:2px solid var(--dsw-alias-border-l2,#80808066);border-top-color:var(--dsw-alias-state-business-primary,#4176e6);border-radius:50%;flex:none;width:13px;height:13px;animation:.7s linear infinite _8LSg3W_dwb-spin}@keyframes _8LSg3W_dwb-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-spin{animation-duration:1.6s}}._8LSg3W_dwb-empty{color:var(--dsw-alias-label-secondary,#9a9a9a);flex-direction:column;align-items:flex-start;gap:12px;padding:20px 18px;font-size:12.5px;display:flex}._8LSg3W_dwb-empty-ico{color:var(--dsw-alias-label-dimmed,#777);opacity:.8}._8LSg3W_dwb-body{flex:1;min-height:0;display:flex;overflow:hidden}._8LSg3W_dwb-tree-col{flex-direction:column;flex:0 1 340px;min-width:0;display:flex;overflow:hidden}._8LSg3W_dwb-preview-slot{border-right:1px solid var(--dsw-alias-border-l3,#80808033);background:var(--dsw-alias-bg-layer-1,#222);flex-direction:column;flex:1 1 auto;width:auto;min-width:320px;animation:.2s _8LSg3W_dwb-slide-in;display:flex}@keyframes _8LSg3W_dwb-slide-in{0%{opacity:0;width:0}to{opacity:1;width:340px}}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-preview-slot{animation:none}}._8LSg3W_dwb-preview-panel{flex-direction:column;flex:1;min-width:0;display:flex;overflow:hidden}._8LSg3W_dwb-preview-head{flex-wrap:wrap;flex:none;align-items:center;gap:6px;padding:10px 12px 6px;display:flex}._8LSg3W_dwb-preview-name{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:12.5px;font-weight:600;overflow:hidden}._8LSg3W_dwb-preview-meta{color:var(--dsw-alias-label-caption,#8a8a8a);flex:none;font-size:11px}._8LSg3W_dwb-preview-pre{color:var(--dsw-alias-label-primary,#e8e8e8);white-space:pre;flex:1;margin:0;padding:4px 12px 10px;font:11.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;overflow:auto}[class*=dwb-preview-pre][data-dwb-lines]{padding-left:0}._dwb-ln{display:flex;align-items:flex-start}.dwb-ln-no{flex:none;width:44px;padding-right:10px;text-align:right;color:var(--dsw-alias-label-dimmed,#777);user-select:none;-webkit-user-select:none;opacity:.75;cursor:default}.dwb-ln-no:hover{color:var(--dsw-alias-label-primary,#e8e8e8);opacity:1}.dwb-ln-src{flex:1;min-width:0;white-space:pre}._8LSg3W_dwb-preview-actions{flex:none;align-items:center;gap:8px;padding:0 12px 10px;display:flex}._8LSg3W_dwb-editor{resize:none;color:var(--dsw-alias-label-primary,#e8e8e8);white-space:pre;tab-size:2;background:0 0;border:0;outline:none;flex:1;padding:4px 12px 10px;font:11.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;overflow:auto}._8LSg3W_dwb-editor:focus{outline:none}._8LSg3W_dwb-edit-saving{color:var(--dsw-alias-label-caption,#8a8a8a);font-size:11px}._8LSg3W_dwb-edit-saveerr{color:var(--dsw-alias-state-error-primary,#e5484d);text-overflow:ellipsis;white-space:nowrap;max-width:120px;font-size:11px;overflow:hidden}._8LSg3W_dwb-prevbtn{border:1px solid var(--dsw-alias-border-l2,#80808059);height:28px;color:var(--dsw-alias-label-secondary,#9a9a9a);font:inherit;cursor:pointer;background:0 0;border-radius:8px;flex:none;justify-content:center;align-items:center;padding:0 10px;font-size:12px;display:inline-flex}._8LSg3W_dwb-prevbtn:hover{color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#8080801f)}._8LSg3W_dwb-prevbtn:disabled{opacity:.45;cursor:not-allowed}._8LSg3W_dwb-hint{border:1.5px dashed var(--dsw-alias-state-business-primary,#4176e6);pointer-events:none;border-radius:20px;justify-content:center;align-items:center;display:flex;position:absolute;inset:10px}._8LSg3W_dwb-hint-chip{background:var(--dsw-alias-bg-layer-2,#262626);color:var(--dsw-alias-label-primary,#e8e8e8);box-shadow:var(--dsw-shadow-lv2,0 4px 12px #00000040);border-radius:999px;align-items:center;gap:7px;padding:9px 15px;font-size:13px;display:flex}._8LSg3W_dwb-hint-chip svg{color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-act{color:var(--dsw-alias-label-secondary,#9a9a9a);cursor:pointer;font:inherit;background:0 0;border:0;border-radius:8px;align-items:center;gap:6px;padding:5px 8px;display:inline-flex}._8LSg3W_dwb-act:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f);color:var(--dsw-alias-label-primary,#e8e8e8)}._8LSg3W_dwb-act-on{color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-row:focus-visible,._8LSg3W_dwb-hicon:focus-visible,._8LSg3W_dwb-icobtn:focus-visible,._8LSg3W_dwb-act:focus-visible,._8LSg3W_dwb-addbtn:focus-visible,._8LSg3W_dwb-prevbtn:focus-visible,._8LSg3W_dwb-file-ico-btn:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:-2px}._8LSg3W_dwb-tabs{border-bottom:1px solid var(--dsw-alias-border-l3,#80808033);flex:none;gap:2px;padding:0 14px;display:flex}._8LSg3W_dwb-tab{height:36px;color:var(--dsw-alias-label-secondary,#9a9a9a);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:10px 10px 0 0;flex:1;justify-content:center;align-items:center;gap:6px;font-size:12.5px;font-weight:500;display:inline-flex;position:relative}._8LSg3W_dwb-tab:hover{color:var(--dsw-alias-label-primary,#e8e8e8);background:var(--dsw-alias-interactive-bg-hover,#80808014)}._8LSg3W_dwb-tab-on{color:var(--dsw-alias-label-primary,#e8e8e8)}._8LSg3W_dwb-tab-ind{background:var(--dsw-alias-state-business-primary,#4176e6);opacity:0;border-radius:999px;height:2px;transition:opacity .16s,transform .16s;position:absolute;bottom:-1px;left:24%;right:24%;transform:scaleX(.4)}._8LSg3W_dwb-tab-on ._8LSg3W_dwb-tab-ind{opacity:1;transform:scaleX(1)}._8LSg3W_dwb-tab:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:-2px}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-tab-ind{transition:none}}._8LSg3W_dwb-tabbody{flex-direction:column;flex:1;min-height:0;display:flex}._8LSg3W_dwb-set{flex-direction:column;flex:1;gap:2px;padding:8px 16px 14px;display:flex;overflow:auto}._8LSg3W_dwb-setsec{letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-caption,#8a8a8a);padding:10px 4px 6px;font-size:11px;font-weight:600}._8LSg3W_dwb-setrow{border-radius:12px;align-items:center;gap:12px;padding:9px 10px;display:flex}._8LSg3W_dwb-setrow:hover{background:var(--dsw-alias-interactive-bg-hover,#8080800f)}._8LSg3W_dwb-setinfo{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}._8LSg3W_dwb-setlabel{color:var(--dsw-alias-label-primary,#e8e8e8);font-size:12.5px}._8LSg3W_dwb-setcap{color:var(--dsw-alias-label-caption,#8a8a8a);font-size:11px}._8LSg3W_dwb-switch{border:1px solid var(--dsw-alias-border-l2,#80808066);background:var(--dsw-alias-interactive-bg-hover,#8080802e);cursor:pointer;border-radius:999px;flex:none;width:34px;height:20px;padding:0;transition:background .15s,border-color .15s;position:relative}._8LSg3W_dwb-switch:after{content:\"\";background:var(--dsw-alias-label-secondary,#9a9a9a);border-radius:50%;width:14px;height:14px;transition:transform .15s;position:absolute;top:2px;left:2px}._8LSg3W_dwb-switch[aria-checked=true]{background:var(--dsw-alias-state-business-primary,#4176e6);border-color:#0000}._8LSg3W_dwb-switch[aria-checked=true]:after{background:#fff;transform:translate(14px)}@media (prefers-reduced-motion:reduce){._8LSg3W_dwb-switch,._8LSg3W_dwb-switch:after{transition:none}}._8LSg3W_dwb-setselect{min-width:118px;height:28px;color:var(--dsw-alias-label-primary,#e8e8e8);border:1px solid var(--dsw-alias-border-l2,#80808059);font:inherit;background:0 0;border-radius:8px;outline:none;flex:none;padding:0 8px;font-size:12px}._8LSg3W_dwb-setselect:focus-visible{border-color:var(--dsw-alias-state-business-primary,#4176e6)}._8LSg3W_dwb-setfoot{justify-content:flex-end;padding:8px 4px 2px;display:flex}._8LSg3W_dwb-setnote{color:var(--dsw-alias-label-dimmed,#777);padding:2px 10px 8px;font-size:11px}._8LSg3W_dwb-setpage{max-width:640px;padding:8px 8px 28px}._8LSg3W_dwb-star-section{border-top:1px solid var(--dsw-alias-border-l3,#80808033);padding:12px 10px 0}._8LSg3W_dwb-star-row{align-items:center;gap:12px;display:flex}._8LSg3W_dwb-star-info{flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}._8LSg3W_dwb-star-label{color:var(--dsw-alias-label-primary,#e8e8e8);font-size:12.5px}._8LSg3W_dwb-star-link{border:1px solid var(--dsw-alias-border-l2,#80808059);height:28px;color:var(--dsw-alias-state-business-primary,#4176e6);font:inherit;cursor:pointer;white-space:nowrap;background:0 0;border-radius:8px;flex:none;justify-content:center;align-items:center;padding:0 12px;font-size:12px;text-decoration:none;transition:background .12s,color .12s;display:inline-flex}._8LSg3W_dwb-star-link:hover{background:var(--dsw-alias-interactive-bg-hover,#8080801f)}.dsw-text-ref,[data-text-ref]{background:#5a9e6f1f;border-radius:3px;padding:1px 3px;font-weight:500;transition:background .15s;color:#5a9e6f!important}.dsw-text-ref:hover,[data-text-ref]:hover{background:#5a9e6f38}._8LSg3W_dwb-crow ._8LSg3W_dwb-name{flex:0 auto;max-width:40%;font-weight:600}._8LSg3W_dwb-crow-line{color:var(--dsw-alias-label-caption,#8a8a8a);font-variant-numeric:tabular-nums;flex:none;font-size:11px}._8LSg3W_dwb-crow-snippet{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-secondary,#9a9a9a);flex:1;font-size:11.5px;overflow:hidden}._8LSg3W_dwb-mark{color:inherit;background:#ffc40040;border-radius:3px;padding:0 1px}._8LSg3W_dwb-ctx{z-index:120;background:var(--dsw-alias-bg-layer-2,#2c2c2c);border:1px solid var(--dsw-alias-border-l2,#80808059);border-radius:10px;flex-direction:column;gap:2px;min-width:184px;padding:4px;display:flex;position:fixed;box-shadow:0 8px 24px #00000059}._8LSg3W_dwb-ctx-item{color:inherit;font:inherit;text-align:left;cursor:pointer;white-space:nowrap;background:0 0;border:0;border-radius:7px;padding:6px 10px;font-size:12.5px}._8LSg3W_dwb-ctx-item:hover{background:var(--dsw-alias-interactive-bg-hover,#80808024)}";
		const tagId = "dsh-workbench-panel/panel.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-workbench-panel";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var panel_module_css_default = {
			"dwb-hint-chip": "_8LSg3W_dwb-hint-chip",
			"dwb-preview-btn-on": "_8LSg3W_dwb-preview-btn-on",
			"dwb-file-ico-btn": "_8LSg3W_dwb-file-ico-btn",
			"dwb-filter": "_8LSg3W_dwb-filter",
			"dwb-chev": "_8LSg3W_dwb-chev",
			"dwb-tabbody": "_8LSg3W_dwb-tabbody",
			"dwb-preview-head": "_8LSg3W_dwb-preview-head",
			"dwb-setnote": "_8LSg3W_dwb-setnote",
			"dwb-star-row": "_8LSg3W_dwb-star-row",
			"dwb-panel": "_8LSg3W_dwb-panel",
			"dwb-icobtn": "_8LSg3W_dwb-icobtn",
			"dwb-prevbtn": "_8LSg3W_dwb-prevbtn",
			"dwb-tree": "_8LSg3W_dwb-tree",
			"dwb-ctx": "_8LSg3W_dwb-ctx",
			"dwb-hicon": "_8LSg3W_dwb-hicon",
			"dwb-selbar": "_8LSg3W_dwb-selbar",
			"dwb-tab-on": "_8LSg3W_dwb-tab-on",
			"dwb-tab-ind": "_8LSg3W_dwb-tab-ind",
			"dwb-setfoot": "_8LSg3W_dwb-setfoot",
			"dwb-head": "_8LSg3W_dwb-head",
			"dwb-tab": "_8LSg3W_dwb-tab",
			"dwb-chev-slot": "_8LSg3W_dwb-chev-slot",
			"dwb-setcap": "_8LSg3W_dwb-setcap",
			"dwb-row-preview-dot": "_8LSg3W_dwb-row-preview-dot",
			"dwb-spin": "_8LSg3W_dwb-spin",
			"dwb-hint": "_8LSg3W_dwb-hint",
			"dwb-row-file": "_8LSg3W_dwb-row-file",
			"dwb-addbtn": "_8LSg3W_dwb-addbtn",
			"dwb-switch": "_8LSg3W_dwb-switch",
			"dwb-selbar-count": "_8LSg3W_dwb-selbar-count",
			"dwb-star-info": "_8LSg3W_dwb-star-info",
			"dwb-preview-pre": "_8LSg3W_dwb-preview-pre",
			"dwb-tree-col": "_8LSg3W_dwb-tree-col",
			"dwb-empty-ico": "_8LSg3W_dwb-empty-ico",
			"dwb-setinfo": "_8LSg3W_dwb-setinfo",
			"dwb-crow-line": "_8LSg3W_dwb-crow-line",
			"dwb-layer": "_8LSg3W_dwb-layer",
			"dwb-ico": "_8LSg3W_dwb-ico",
			"dwb-filterrow": "_8LSg3W_dwb-filterrow",
			"dwb-hintline": "_8LSg3W_dwb-hintline",
			"dwb-act-on": "_8LSg3W_dwb-act-on",
			"dwb-setlabel": "_8LSg3W_dwb-setlabel",
			"dwb-chev-on": "_8LSg3W_dwb-chev-on",
			"dwb-setselect": "_8LSg3W_dwb-setselect",
			"dwb-empty": "_8LSg3W_dwb-empty",
			"dwb-star-label": "_8LSg3W_dwb-star-label",
			"dwb-star-link": "_8LSg3W_dwb-star-link",
			"dwb-head-ico": "_8LSg3W_dwb-head-ico",
			"dwb-setpage": "_8LSg3W_dwb-setpage",
			"dwb-title": "_8LSg3W_dwb-title",
			"dwb-edit-saveerr": "_8LSg3W_dwb-edit-saveerr",
			"dwb-preview-actions": "_8LSg3W_dwb-preview-actions",
			"dwb-note": "_8LSg3W_dwb-note",
			"dwb-setsec": "_8LSg3W_dwb-setsec",
			"dwb-filter-clear": "_8LSg3W_dwb-filter-clear",
			"dwb-row": "_8LSg3W_dwb-row",
			"dwb-edit-saving": "_8LSg3W_dwb-edit-saving",
			"dwb-name": "_8LSg3W_dwb-name",
			"dwb-popup-on": "_8LSg3W_dwb-popup-on",
			"dwb-row-sel": "_8LSg3W_dwb-row-sel",
			"dwb-preview-name": "_8LSg3W_dwb-preview-name",
			"dwb-crow": "_8LSg3W_dwb-crow",
			"dwb-crow-snippet": "_8LSg3W_dwb-crow-snippet",
			"dwb-ctx-item": "_8LSg3W_dwb-ctx-item",
			"dwb-selrow": "_8LSg3W_dwb-selrow",
			"dwb-set": "_8LSg3W_dwb-set",
			"dwb-editor": "_8LSg3W_dwb-editor",
			"dwb-preview-meta": "_8LSg3W_dwb-preview-meta",
			"dwb-row-active": "_8LSg3W_dwb-row-active",
			"dwb-preview-panel": "_8LSg3W_dwb-preview-panel",
			"dwb-folder-svg": "_8LSg3W_dwb-folder-svg",
			"dwb-hicon-on": "_8LSg3W_dwb-hicon-on",
			"dwb-row-dir": "_8LSg3W_dwb-row-dir",
			"dwb-sel": "_8LSg3W_dwb-sel",
			"dwb-pager-btn": "_8LSg3W_dwb-pager-btn",
			"dwb-slide-in": "_8LSg3W_dwb-slide-in",
			"dwb-act": "_8LSg3W_dwb-act",
			"dwb-body": "_8LSg3W_dwb-body",
			"dwb-note-err": "_8LSg3W_dwb-note-err",
			"dwb-tabs": "_8LSg3W_dwb-tabs",
			"dwb-setrow": "_8LSg3W_dwb-setrow",
			"dwb-popup": "_8LSg3W_dwb-popup",
			"dwb-preview-btn": "_8LSg3W_dwb-preview-btn",
			"dwb-preview-slot": "_8LSg3W_dwb-preview-slot",
			"dwb-star-section": "_8LSg3W_dwb-star-section",
			"dwb-size": "_8LSg3W_dwb-size",
			"dwb-mark": "_8LSg3W_dwb-mark"
		};
		//#endregion
		//#region src/client/format.ts
		/**
		* 纯格式化工具(浏览器端,无 DOM / 无副作用),供面板与单元测试复用。
		*/
		/** 人类可读文件大小(空值返回空串)。 */
		const fmtSize = (n) => {
			if (n == null) return "";
			if (n < 1024) return `${n} B`;
			if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
			return `${(n / 1048576).toFixed(1)} MB`;
		};
		/** 浏览器安全的 basename(兼容正斜杠结尾;DSH 内不依赖 node:path)。 */
		const basename = (p) => {
			const s = p.replace(/\/+$/, "");
			const i = s.lastIndexOf("/");
			return i >= 0 ? s.slice(i + 1) : s;
		};
		/** 取小写扩展名;点开头(隐藏文件)或无扩展名返回空串。 */
		const extOf = (name) => {
			const i = name.lastIndexOf(".");
			return i <= 0 ? "" : name.slice(i + 1).toLowerCase();
		};
		//#endregion
		//#region src/client/index.tsx
		/**
		* dsh-workbench-panel — Client 半区(原生包 v0.3)
		*
		* 交互对标 dsh-better-sidebar:面板顶部 Tab 栏(文件 / 设置)切换页面;
		* 设置页逐项开关/下拉实时生效;并注册 DSH 设置壳的 settings.section 页。
		* 通过 /dsh-wb/api/* JSON 路由调用 Host(list / peek / search / native / config)。
		* 浏览器 bundle(src/client/index.tsx → lib/client.js,__ModuleLoader__ 格式)。
		*/
		const MARKER = "application/x-dsh-ws-file";
		const C = (k) => panel_module_css_default[k] ?? k;
		async function api(method, payload) {
			return (await fetch(`/dsh-wb/api/${method}`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(payload)
			})).json();
		}
		const NS = "dsh-workbench-panel";
		const DICTS = {
			zh: {
				"panel.title": "工作区文件",
				"ws.current": "当前目录",
				"search.ph": "搜索文件名或内容…",
				hint: "点击/拖拽插入;Shift 或 ⌘ 点击可多选批量插入",
				"empty.title": "还没有可浏览的工作区。选择一个项目文件夹,即可在这里查看目录文件。",
				"empty.add": "+ 选择文件夹作为工作区",
				"loading.ws": "正在加载工作区…",
				"hit.name": "文件名匹配 {n} 项",
				"hit.content": "内容匹配 {n} 行",
				"hit.content.load": "正在搜索内容…",
				"hit.none": "没有匹配「{q}」的文件名或内容",
				truncated: "已截断,仅显示前 {n} 项",
				loading: "加载中…",
				"load.fail": "加载失败: ",
				read: "读取中…",
				"read.fail": "读取失败: ",
				"too.large": "文件过大({s}),仅支持插入引用",
				binary: "二进制文件,仅支持插入引用",
				"btn.ref": "插入引用",
				"btn.content": "插入内容",
				"btn.content.tip": "把文件内容插入输入框",
				"btn.content.no": "文件过大或二进制,无法内联",
				"sidebar.tooltip": "工作区文件",
				"sidebar.label": "文件",
				refresh: "刷新",
				close: "关闭",
				"close.preview": "关闭预览",
				"row.tip": "点击或拖拽到输入框",
				"preview.tip": "预览 (P)",
				"row.menu.copy": "复制路径",
				"row.menu.reveal": "在文件管理器中显示",
				"row.menu.reveal.finder": "在访达中显示",
				"row.menu.reveal.explorer": "在资源管理器中显示",
				"row.menu.sidebarPreview": "在侧栏预览",
				"path.copied": "已复制路径",
				"reveal.fail": "无法在文件管理器中显示: ",
				"copy.fail": "复制失败: ",
				"preview.fail": "无法预览: ",
				"preview.noSession": "无法预览: 当前没有活动会话",
				"preview.unavailable": "无法预览: 右侧栏不可用",
				"insert.tip": "插入引用",
				"drop.hint": "松开以插入文件引用到输入框",
				"drop.hint.dir": "松开以插入目录树",
				"add.ws": "添加工作区",
				"dir.tree.fail": "目录树生成失败: ",
				"sel.count": "已选 {n} 项",
				"sel.insert": "插入所选",
				"sel.clear": "清除",
				"preview.page": "第 {n} 页",
				"preview.lines": "{n} 行",
				"preview.prev": "上一页",
				"preview.next": "下一页",
				"edit": "编辑",
				"edit.save": "保存",
				"edit.discard": "放弃",
				"edit.cancel": "取消",
				"edit.dirty": "已修改",
				"edit.saving": "保存中…",
				"edit.save.fail": "保存失败: ",
				"edit.save.ok": "已保存",
				"edit.confirm.discard": "放弃修改？",
				"edit.readonly": "只读文件",
				"edit.preview.tip": "预览 / 编辑 (P)",
				"tab.files": "文件",
				"tab.settings": "设置",
				"settings.title": "面板设置",
				"settings.general": "通用",
				"settings.hideNoise": "隐藏噪声目录",
				"settings.hideNoise.desc": ".git · node_modules · dist 等",
				"settings.showSize": "显示文件大小",
				"settings.refStyle": "文件引用格式",
				"settings.refStyle.rel": "相对路径",
				"settings.refStyle.abs": "绝对路径",
				"settings.peekLines": "预览行数",
				"settings.width": "面板宽度",
				"settings.width.narrow": "紧凑",
				"settings.width.std": "标准",
				"settings.width.wide": "宽松",
				"settings.restore": "恢复默认",
				"settings.note": "设置会持久保存到当前 Profile,重启后依然生效。",
				"settings.nav": "工作区文件",
				"star.ask": "⭐ 顺手留颗 Star，作者能高兴一整天",
				"star.cta": "★ 给一颗 Star",
				"drawer.tip": "文件目录",
				"drawer.open": "打开文件抽屉",
				"drawer.label": "工作区文件"
			},
			en: {
				"panel.title": "Workspace Files",
				"ws.current": "Current dir",
				"search.ph": "Search file names or contents…",
				hint: "Click / drag to insert; Shift or ⌘ click to select multiple",
				"empty.title": "No browsable workspace yet. Pick a project folder to view its files.",
				"empty.add": "+ Choose a folder as workspace",
				"loading.ws": "Loading workspaces…",
				"hit.name": "File name matches: {n}",
				"hit.content": "Content matches: {n} lines",
				"hit.content.load": "Searching contents…",
				"hit.none": "No file names or contents match \"{q}\"",
				truncated: "Truncated: showing the first {n}",
				loading: "Loading…",
				"load.fail": "Load failed: ",
				read: "Reading…",
				"read.fail": "Read failed: ",
				"too.large": "File too large ({s}); reference only",
				binary: "Binary file; reference only",
				"btn.ref": "Insert reference",
				"btn.content": "Insert content",
				"btn.content.tip": "Insert the file content into the composer",
				"btn.content.no": "Too large or binary — cannot inline",
				"sidebar.tooltip": "Workspace Files",
				"sidebar.label": "Files",
				refresh: "Refresh",
				close: "Close",
				"close.preview": "Close preview",
				"row.tip": "click or drag to the composer",
				"preview.tip": "Preview (P)",
				"row.menu.copy": "Copy path",
				"row.menu.reveal": "Reveal in file manager",
				"row.menu.reveal.finder": "Reveal in Finder",
				"row.menu.reveal.explorer": "Reveal in Explorer",
				"row.menu.sidebarPreview": "Preview in sidebar",
				"path.copied": "Path copied",
				"reveal.fail": "Cannot reveal in file manager: ",
				"copy.fail": "Copy failed: ",
				"preview.fail": "Cannot preview: ",
				"preview.noSession": "Cannot preview: no active session",
				"preview.unavailable": "Cannot preview: right sidebar unavailable",
				"insert.tip": "Insert reference",
				"drop.hint": "Release to insert the file reference into the composer",
				"drop.hint.dir": "Release to insert the folder tree",
				"add.ws": "Add workspace",
				"dir.tree.fail": "Folder tree failed: ",
				"sel.count": "{n} selected",
				"sel.insert": "Insert",
				"sel.clear": "Clear",
				"preview.page": "Page {n}",
				"preview.lines": "{n} lines",
				"preview.prev": "Previous page",
				"preview.next": "Next page",
				"edit": "Edit",
				"edit.save": "Save",
				"edit.discard": "Discard",
				"edit.cancel": "Cancel",
				"edit.dirty": "Modified",
				"edit.saving": "Saving…",
				"edit.save.fail": "Save failed: ",
				"edit.save.ok": "Saved",
				"edit.confirm.discard": "Discard changes?",
				"edit.readonly": "Read-only",
				"edit.preview.tip": "Preview / Edit (P)",
				"tab.files": "Files",
				"tab.settings": "Settings",
				"settings.title": "Panel settings",
				"settings.general": "General",
				"settings.hideNoise": "Hide noise dirs",
				"settings.hideNoise.desc": ".git · node_modules · dist …",
				"settings.showSize": "Show file sizes",
				"settings.refStyle": "File reference format",
				"settings.refStyle.rel": "Relative path",
				"settings.refStyle.abs": "Absolute path",
				"settings.peekLines": "Preview lines",
				"settings.width": "Panel width",
				"settings.width.narrow": "Narrow",
				"settings.width.std": "Standard",
				"settings.width.wide": "Wide",
				"settings.restore": "Reset to defaults",
				"settings.note": "Settings persist in this profile and survive restarts.",
				"settings.nav": "Workspace Explorer",
				"star.ask": "⭐ Drop a Star if it helped — it makes the author's day",
				"star.cta": "★ Give a Star",
				"drawer.tip": "Files",
				"drawer.open": "Open files drawer",
				"drawer.label": "Workspace Files"
			}
		};
		/** 插件根 Context:服务在 apply() 时可能尚未创建,故延迟解析。 */
		const root = { ctx: null };
		/** 按名取服务(0.1.5/0.2.0 通用),缺失或未就绪返回 null。 */
		const svc = (name) => {
			const ctx = root.ctx;
			if (ctx === null) return null;
			try {
				return ctx.get(name) ?? null;
			} catch {
				return null;
			}
		};
		/** 目录选择:0.2.0 走 uiWorkspace,0.1.5 走 workspaces.pickDirectory,均不可用时返回 null。 */
		const pickDirectory = async () => {
			try {
				const ui = svc("uiWorkspace");
				if (ui !== null) return await ui.pickDirectory();
				const ws = svc("workspaces");
				if (ws !== null && typeof ws.pickDirectory === "function") return await ws.pickDirectory();
				console.warn("[dsh-workbench-panel] no directory picker service available");
			} catch (err) {
				console.warn("[dsh-workbench-panel] pickDirectory failed", String(err?.message ?? err));
			}
			return null;
		};
		/** apply() 注入成功后保存,供 @ 触发源按 sessionId 兜底查 cwd。 */
		let sessionsList = null;
		/** 当前会话 id 读取器(uiSession.adapter.current 的 StandardSourceBinding.key)。 */
		let readCurrentSessionId = null;
		let sidebarRightSvc = null;
		/** 构造文件资源地址(镜像 DSH 的 fileAddressFor/sessionFileAddress 编码约定)。 */
		const FILE_ADDRESS_PREFIX = "dsh-resource://file/";
		const encodeSeg = (s) => encodeURIComponent(s).replace(/%3A/gi, ":");
		const fileAddressFor = (sessionId, path) => {
			const normalized = path.replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
			return `${FILE_ADDRESS_PREFIX}session/${encodeSeg(sessionId)}/${normalized.split("/").map(encodeSeg).join("/")}`;
		};
		const FOLDER_D = "M1.5 2.5A1.5 1.5 0 0 1 3 1h3.2l1.6 2H13a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 13 13H3a1.5 1.5 0 0 1-1.5-1.5v-9z";
		const DOC_BODY = "M4.3 1.7h5.3l2.7 2.7v8.9a1 1 0 0 1-1 1H4.3a1 1 0 0 1-1-1V2.7a1 1 0 0 1 1-1z";
		const DOC_FOLD = "M9.6 1.7L12.3 4.4H9.6z";
		const GEAR_D = "M8 9.9a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM8 4.3V2.9M8 13.1v-1.4M4.3 8H2.9M13.1 8h-1.4M5.2 5.2L4.1 4.1M11.9 11.9l-1.1-1.1M5.2 10.8L4.1 11.9M11.9 4.1l-1.1 1.1";
		const GLYPHS = {
			code: "M6.4 6.1L4.9 8l1.5 1.9M9.6 6.1l1.5 1.9L9.6 9.9",
			image: "M3.6 12.4l2.7-2.7 1.8 1.8 1.5-1.5 2.8 2.4M5.4 6.4a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z",
			markdown: "M5.1 11.2l1.9-2.9 1.9 2.9M5.1 8.4h3.8",
			config: "M3.2 5.6h3.6M9 5.6h3.8M3.2 10.4h3.6M9 10.4h3.8M7.4 3.8v3.6M7.4 8.6v3.6",
			css: "M6.2 4.4v7.2M9.8 4.4v7.2M4.9 6.9h6.2M4.9 9.1h6.2",
			shell: "M3.6 5.4l2.4 2.6L3.6 10.6M8.1 10.6h4.3",
			plain: ""
		};
		const FILE_META = {
			ts: ["#3178c6", "code"],
			tsx: ["#3178c6", "code"],
			mts: ["#3178c6", "code"],
			cts: ["#3178c6", "code"],
			js: ["#d4a72c", "code"],
			jsx: ["#d4a72c", "code"],
			mjs: ["#d4a72c", "code"],
			cjs: ["#d4a72c", "code"],
			py: ["#3572a5", "code"],
			pyi: ["#3572a5", "code"],
			rs: ["#e0a15e", "code"],
			go: ["#00add8", "code"],
			java: ["#b07219", "code"],
			rb: ["#cc342d", "code"],
			php: ["#777bb4", "code"],
			swift: ["#f05138", "code"],
			kt: ["#7f52ff", "code"],
			sh: ["#4c9a4a", "shell"],
			bash: ["#4c9a4a", "shell"],
			zsh: ["#4c9a4a", "shell"],
			json: ["#c9a227", "config"],
			yml: ["#5b7c99", "config"],
			yaml: ["#5b7c99", "config"],
			toml: ["#5b7c99", "config"],
			ini: ["#5b7c99", "config"],
			env: ["#5b7c99", "config"],
			cfg: ["#5b7c99", "config"],
			conf: ["#5b7c99", "config"],
			md: ["#4f8ac9", "markdown"],
			mdx: ["#4f8ac9", "markdown"],
			txt: ["#8a919c", "plain"],
			rst: ["#4f8ac9", "markdown"],
			css: ["#2965f1", "css"],
			scss: ["#c6538c", "css"],
			less: ["#1d70b8", "css"],
			html: ["#e34c26", "code"],
			htm: ["#e34c26", "code"],
			xml: ["#e34c26", "code"],
			svg: ["#5a67d8", "image"],
			png: ["#5a67d8", "image"],
			jpg: ["#5a67d8", "image"],
			jpeg: ["#5a67d8", "image"],
			gif: ["#5a67d8", "image"],
			webp: ["#5a67d8", "image"],
			ico: ["#5a67d8", "image"],
			avif: ["#5a67d8", "image"],
			sql: ["#c98a1b", "config"]
		};
		const DEFAULT_META = ["#8a919c", "plain"];
		const NOISE = [
			".git",
			"node_modules",
			"__pycache__",
			".venv",
			"venv",
			".pytest_cache",
			".ruff_cache",
			".mypy_cache",
			"dist",
			"build",
			".next",
			".nuxt",
			"coverage",
			".idea",
			"target"
		];
		const CFG_DEFAULTS = {
			hideNoise: true,
			showSize: true,
			refStyle: "relative",
			peekLines: 60,
			width: 384
		};
		const CFG_FIELDS = [
			"hideNoise",
			"showSize",
			"refStyle",
			"peekLines",
			"width"
		];
		/** 设置命名空间 = 组合补丁里的 entry id(cordis.patch.yml → workspace-explorer)。 */
		const SETTINGS_NS = "dsh-workbench-panel";
		/** 备用命名空间:不同安装路径下 entry id 可能不同,按序探测。 */
		const SETTINGS_NS_CANDIDATES = [
			SETTINGS_NS,
			"dsh-workbench-panel",
			"dsh-external/dsh-workbench-panel",
			"dsh-workbench-panel"
		];
		let cfg = { ...CFG_DEFAULTS };
		const cfgListeners = /* @__PURE__ */ new Set();
		const getCfg = () => cfg;
		const notifyCfg = () => {
			cfgListeners.forEach((fn) => fn(cfg));
		};
		const syncHostCfg = () => {
			api("config", {
				ignore: cfg.hideNoise ? NOISE.slice() : [],
				peekMaxLines: cfg.peekLines
			}).catch(() => {});
		};
		/** 当前绑定的 settings 表单(configForms 就绪后由 apply() 接入;null = 纯内存模式)。 */
		let settingsForm = null;
		/** 表单未就绪期间累积的写入,就绪后 flush(避免丢失启动早期的用户改动)。 */
		let pendingWrites = null;
		/** 把 Host settings 快照校验为合法配置补丁(逐字段类型/范围过滤,非法字段忽略)。 */
		function sanitizeCfg(raw) {
			const out = {};
			if (raw === null || typeof raw !== "object") return out;
			const v = raw;
			if (typeof v.hideNoise === "boolean") out.hideNoise = v.hideNoise;
			if (typeof v.showSize === "boolean") out.showSize = v.showSize;
			if (v.refStyle === "relative" || v.refStyle === "absolute") out.refStyle = v.refStyle;
			if (typeof v.peekLines === "number" && Number.isFinite(v.peekLines)) out.peekLines = Math.min(500, Math.max(10, Math.floor(v.peekLines)));
			if (typeof v.width === "number" && Number.isFinite(v.width)) out.width = Math.min(640, Math.max(240, Math.floor(v.width)));
			return out;
		}
		/** 采纳外部(Host settings)值:仅应用与当前不同的字段并广播 + 同步 Host 路由;不回写 settings,避免回声循环。 */
		function adoptCfg(raw) {
			const patch = sanitizeCfg(raw);
			const changed = {};
			for (const key of CFG_FIELDS) {
				const value = patch[key];
				if (value !== void 0 && value !== cfg[key]) Object.assign(changed, { [key]: value });
			}
			if (Object.keys(changed).length === 0) return;
			cfg = {
				...cfg,
				...changed
			};
			notifyCfg();
			syncHostCfg();
		}
		/** 把补丁记入待写队列并尝试 flush(表单未就绪时仅入队)。 */
		function persistCfg(patch) {
			const pending = pendingWrites ?? {};
			for (const key of CFG_FIELDS) {
				const value = patch[key];
				if (value !== void 0) Object.assign(pending, { [key]: value });
			}
			pendingWrites = pending;
			flushPendingCfg();
		}
		/** 就绪时把待写队列逐字段写入 Host(相同值跳过);返回是否已派发写入(在途时调用方应跳过采纳,等 fold 回来)。 */
		function flushPendingCfg() {
			const form = settingsForm;
			const pending = pendingWrites;
			if (form === null || pending === null) return false;
			if (form.getSnapshot().status !== "ready") return false;
			pendingWrites = null;
			for (const key of CFG_FIELDS) {
				const value = pending[key];
				if (value === void 0) continue;
				if (form.getSnapshot().value?.[key] === value) continue;
				form.set(key, value).then((ok) => {
					if (!ok) console.warn("[dsh-workbench-panel] settings write rejected:", key);
				}).catch((err) => {
					console.warn("[dsh-workbench-panel] settings write failed:", key, String(err?.message ?? err));
				});
			}
			return true;
		}
		const setCfg = (patch) => {
			cfg = {
				...cfg,
				...patch
			};
			notifyCfg();
			syncHostCfg();
			persistCfg(patch);
		};
		const resetCfg = () => {
			cfg = { ...CFG_DEFAULTS };
			notifyCfg();
			syncHostCfg();
			persistCfg({ ...CFG_DEFAULTS });
		};
		const subscribeCfg = (fn) => {
			cfgListeners.add(fn);
			return () => {
				cfgListeners.delete(fn);
			};
		};
		syncHostCfg();
		function FolderSvg({ open }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 16,
				height: 16,
				className: C("dwb-ico dwb-folder-svg"),
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: FOLDER_D,
					fill: open ? "#e8c47c" : "#dcb67a"
				})
			});
		}
		function FileSvg({ color, glyph }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 16 16",
				width: 16,
				height: 16,
				className: C("dwb-ico"),
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: DOC_BODY,
						fill: color
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: DOC_FOLD,
						fill: "rgba(255,255,255,.92)"
					}),
					glyph !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: glyph,
						fill: "none",
						stroke: "#fff",
						strokeWidth: 1.5,
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}) : null
				]
			});
		}
		function ChevronSvg({ open }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 14,
				height: 14,
				className: C("dwb-chev") + (open ? ` ${C("dwb-chev-on")}` : ""),
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M6 4l4 4-4 4",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.5,
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function TabFolderSvg() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 13,
				height: 13,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: FOLDER_D,
					fill: "currentColor"
				})
			});
		}
		function GearSvg() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 13,
				height: 13,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: GEAR_D,
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.3,
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function iconFor(entry, open) {
			if (entry.type === "directory") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FolderSvg, { open });
			const meta = FILE_META[extOf(entry.name)] ?? DEFAULT_META;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileSvg, {
				color: meta[0],
				glyph: GLYPHS[meta[1]] ?? ""
			});
		}
		const openListeners = /* @__PURE__ */ new Set();
		let open = false;
		const getOpen = () => open;
		const setOpen = (v) => {
			open = v;
			openListeners.forEach((fn) => fn(open));
		};
		const subscribeOpen = (fn) => {
			openListeners.add(fn);
			return () => {
				openListeners.delete(fn);
			};
		};
		const toggleDrawer = () => {
			setOpen(!getOpen());
		};
		const closeDrawer = () => {
			setOpen(false);
		};
		const measurePopup = () => {
			const vh = window.innerHeight;
			const header = document.querySelector("[data-slot=\"conversation.session.header\"]");
			/* ==== local: robust bottom limit ==== */
			const top = Math.max(header ? Math.round(header.getBoundingClientRect().bottom) + 8 : 48, 64);
			/* full-height drawer: ignore composer position, dock to window bottom */
			const bottomLimit = vh - 24;
			/* ==== end local: full height ==== */
			return {
				top,
				height: Math.max(200, bottomLimit - top)
			};
		};
		let bridge = null;
		const setBridge = (b) => {
			bridge = b;
		};
		const getBridge = () => bridge;
		/** 当前工作区根目录(Panel 打开/切换时同步;也可由 apply() 通过 sessions 服务自动推导) */
		let activeWorkspaceRoot = null;
		const rootListeners = /* @__PURE__ */ new Set();
		const setActiveRoot = (r) => {
			if (r !== activeWorkspaceRoot) {
				activeWorkspaceRoot = r;
				rootListeners.forEach((fn) => fn(r));
				if (r !== null) invalidateFileCache();
			}
		};
		/** 从 sessions 服务自动推导工作区根目录(面板未打开时的 fallback) */
		let sessionsCwdRoot = null;
		/** 当前会话的 cwd(用于 @ 引用格式化:判断是否可用相对路径;面板挂载时作为初始根目录) */
		let activeCwd = null;
		const cwdListeners = /* @__PURE__ */ new Set();
		const setActiveCwd = (c) => {
			if (c === activeCwd) return;
			activeCwd = c;
			cwdListeners.forEach((fn) => fn(c));
		};
		const subscribeCwd = (fn) => {
			cwdListeners.add(fn);
			return () => {
				cwdListeners.delete(fn);
			};
		};
		function getEffectiveRoot() {
			return activeWorkspaceRoot ?? sessionsCwdRoot;
		}
		/** 文件列表缓存:root → files */
		let fileCacheRoot = null;
		let fileCache = [];
		let fileCachePromise = null;
		async function fetchAllFiles(root) {
			if (fileCacheRoot === root && fileCache.length > 0) return fileCache;
			if (fileCachePromise) return fileCachePromise;
			fileCachePromise = (async () => {
				try {
					const res = await api("tree", {
						root,
						rel: "",
						depth: 10,
						maxEntries: 5e3
					});
					if (!res.ok || !res.entries) return [];
					const files = res.entries.map((e) => ({
						rel: e.rel,
						name: e.name,
						type: e.type,
						path: root.replace(/\/+$/, "") + "/" + e.rel
					}));
					fileCacheRoot = root;
					fileCache = files;
					return files;
				} catch {
					return [];
				} finally {
					fileCachePromise = null;
				}
			})();
			return fileCachePromise;
		}
		function invalidateFileCache() {
			fileCacheRoot = null;
			fileCache = [];
		}
		/**
		 * 落地页(还没建会话)入口:会话头插槽此时不存在、左栏底部按钮也只在会话内渲染,
		 * 所以在 shell.overlay 上挂一个浮动按钮,抽屉关着且没有当前会话时可见。
		 * 抽屉内容由 Panel 自己解析根目录(props.cwd → 最近工作区 → 第一个工作区)。
		 */
		function LandingFab() {
			const [on, setOn] = (0, react.useState)(getOpen());
			const [hasHeader, setHasHeader] = (0, react.useState)(false);
			(0, react.useEffect)(() => subscribeOpen(setOn), []);
			(0, react.useEffect)(() => {
				const probe = () => setHasHeader(Boolean(document.querySelector('[data-slot="conversation.session.header"]')));
				probe();
				const t = setInterval(probe, 800);
				return () => clearInterval(t);
			}, []);
			if (on || hasHeader) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: toggleDrawer,
				title: tr("drawer.tip"),
				"aria-label": tr("drawer.open"),
				style: {
					position: "fixed",
					right: 18,
					bottom: 92,
					zIndex: 2147483000,
					display: "inline-flex",
					alignItems: "center",
					gap: 6,
					height: 34,
					padding: "0 13px",
					borderRadius: 999,
					border: "1px solid rgba(120,160,255,0.32)",
					background: "rgba(22,28,42,0.86)",
					color: "#dbe6ff",
					fontSize: 12,
					lineHeight: 1,
					cursor: "pointer",
					backdropFilter: "blur(8px)",
					boxShadow: "0 6px 20px rgba(0,0,0,0.3)"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 16 16",
					width: 13,
					height: 13,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: FOLDER_D,
						fill: "currentColor"
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: tr("drawer.label") })]
			});
		}
		/**
		 * 左栏底部「工作区文件」按钮:欢迎页也会渲染左栏,这里是最稳妥的入口。
		 */
		function FooterFileAction() {
			const [on, setOn] = (0, react.useState)(getOpen());
			(0, react.useEffect)(() => subscribeOpen(setOn), []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: toggleDrawer,
				title: tr("drawer.tip"),
				"aria-label": tr("drawer.open"),
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: 5,
					height: 26,
					padding: "0 8px",
					border: "none",
					borderRadius: 7,
					background: on ? "rgba(120,160,255,0.18)" : "transparent",
					color: "inherit",
					fontSize: 12,
					lineHeight: 1,
					cursor: "pointer",
					opacity: 0.85
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 16 16",
					width: 12,
					height: 12,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: FOLDER_D,
						fill: "currentColor"
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: tr("drawer.label") })]
			});
		}
		function HeaderAction() {
			const [on, setOn] = (0, react.useState)(getOpen());
			(0, react.useEffect)(() => subscribeOpen(setOn), []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: C("dwb-hicon") + (on ? ` ${C("dwb-hicon-on")}` : ""),
				onClick: toggleDrawer,
				title: tr("drawer.tip"),
				"aria-label": tr("drawer.open"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: tr("drawer.label") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 16 16",
					width: 13,
					height: 13,
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: FOLDER_D,
						fill: "currentColor"
					})
				})]
			});
		}
		function DockBridge(props) {
			const input = props.useInput ? props.useInput((s) => s) : void 0;
			const actions = props.inputActions;
			const draftRef = (0, react.useRef)(input?.draft ?? "");
			draftRef.current = input?.draft ?? "";
			(0, react.useEffect)(() => {
				if (!actions) return;
				setBridge({ insert(text) {
					const draft = draftRef.current;
					const sep = draft === "" || draft.endsWith("\n") ? "" : "\n";
					actions.setDraft(draft + sep + text);
				} });
			}, [actions]);
			return null;
		}
		function SwitchRow(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-setrow"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-setinfo"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setlabel"),
						children: props.label
					}), props.caption ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setcap"),
						children: props.caption
					}) : null]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "switch",
					"aria-checked": props.checked,
					className: C("dwb-switch"),
					onClick: () => props.onChange(!props.checked),
					"aria-label": props.label
				})]
			});
		}
		function SelectRow(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-setrow"),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-setinfo"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setlabel"),
						children: props.label
					}), props.caption ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setcap"),
						children: props.caption
					}) : null]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
					className: C("dwb-setselect"),
					value: props.value,
					onChange: (e) => props.onChange(e.target.value),
					children: props.options.map((o) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
						value: o.value,
						children: o.label
					}, o.value))
				})]
			});
		}
		function SettingsView() {
			const [c, setC] = (0, react.useState)(getCfg());
			(0, react.useEffect)(() => subscribeCfg(setC), []);
			const widthOpts = [
				{
					value: "320",
					label: `${tr("settings.width.narrow")} · 320`
				},
				{
					value: "384",
					label: `${tr("settings.width.std")} · 384`
				},
				{
					value: "480",
					label: `${tr("settings.width.wide")} · 480`
				}
			];
			const refOpts = [{
				value: "relative",
				label: tr("settings.refStyle.rel")
			}, {
				value: "absolute",
				label: tr("settings.refStyle.abs")
			}];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-set"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-star-section"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: C("dwb-star-row"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: C("dwb-star-info"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: C("dwb-star-label"),
									children: tr("star.ask")
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
								className: C("dwb-star-link"),
								href: "https://github.com/Jiyr0119/dsh-workbench-panel",
								target: "_blank",
								rel: "noreferrer",
								children: tr("star.cta")
							})]
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setsec"),
						children: tr("settings.general")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
						label: tr("settings.hideNoise"),
						caption: tr("settings.hideNoise.desc"),
						checked: c.hideNoise,
						onChange: (v) => setCfg({ hideNoise: v })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
						label: tr("settings.showSize"),
						checked: c.showSize,
						onChange: (v) => setCfg({ showSize: v })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectRow, {
						label: tr("settings.refStyle"),
						value: c.refStyle,
						options: refOpts,
						onChange: (v) => setCfg({ refStyle: v })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectRow, {
						label: tr("settings.peekLines"),
						value: String(c.peekLines),
						options: [
							{
								value: "30",
								label: "30"
							},
							{
								value: "60",
								label: "60"
							},
							{
								value: "120",
								label: "120"
							}
						],
						onChange: (v) => setCfg({ peekLines: Number(v) })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectRow, {
						label: tr("settings.width"),
						value: String(c.width),
						options: widthOpts,
						onChange: (v) => setCfg({ width: Number(v) })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setfoot"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: C("dwb-prevbtn"),
							onClick: resetCfg,
							children: tr("settings.restore")
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-setnote"),
						children: tr("settings.note")
					})
				]
			});
		}
		function Panel(props) {
			const wsState = props.useWorkspaces((s) => s);
			props.useSessions((s) => s);
			const workspaces = wsState.items ?? [];
			const [cwd, setCwd] = (0, react.useState)(activeCwd ?? void 0);
			(0, react.useEffect)(() => subscribeCwd((c) => setCwd(c ?? void 0)), []);
			const [root, setRoot] = (0, react.useState)(null);
			const [dirs, setDirs] = (0, react.useState)({});
			const [expanded, setExpanded] = (0, react.useState)({});
			const [filter, setFilter] = (0, react.useState)("");
			const [preview, setPreview] = (0, react.useState)(null);
			const [selected, setSelected] = (0, react.useState)(/* @__PURE__ */ new Set());
			const [selAnchor, setSelAnchor] = (0, react.useState)(null);
			const [tab, setTab] = (0, react.useState)("files");
			const [c, setC] = (0, react.useState)(getCfg());
			(0, react.useEffect)(() => subscribeCfg(setC), []);
			const [ctxMenu, setCtxMenu] = (0, react.useState)(null);
			const [flash, setFlash] = (0, react.useState)("");
			const [nativeFm, setNativeFm] = (0, react.useState)(void 0);
			const flashTimer = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				api("native", { action: "status" }).then((r) => setNativeFm(r.ok ? r.fileManager ?? null : null)).catch(() => setNativeFm(null));
			}, []);
			(0, react.useEffect)(() => {
				const close = () => setCtxMenu(null);
				const onKey = (ev) => {
					if (ev.key === "Escape") setCtxMenu(null);
				};
				window.addEventListener("click", close);
				window.addEventListener("keydown", onKey);
				return () => {
					window.removeEventListener("click", close);
					window.removeEventListener("keydown", onKey);
					if (flashTimer.current !== null) clearTimeout(flashTimer.current);
				};
			}, []);
			const showFlash = (msg) => {
				setFlash(msg);
				if (flashTimer.current !== null) clearTimeout(flashTimer.current);
				flashTimer.current = setTimeout(() => setFlash(""), 2e3);
			};
			const openCtxMenu = (ev, entry) => {
				ev.preventDefault();
				ev.stopPropagation();
				const x = Math.max(4, Math.min(ev.clientX, window.innerWidth - 230));
				const y = Math.max(4, Math.min(ev.clientY, window.innerHeight - 96));
				setCtxMenu({
					entry,
					x,
					y
				});
			};
			const copyPath = (ev) => {
				ev.stopPropagation();
				const entry = ctxMenu?.entry;
				setCtxMenu(null);
				if (!entry) return;
				navigator.clipboard.writeText(entry.path).then(() => showFlash(tr("path.copied"))).catch((err) => showFlash(tr("copy.fail") + String(err?.message ?? err)));
			};
			const revealEntry = (ev) => {
				ev.stopPropagation();
				const entry = ctxMenu?.entry;
				setCtxMenu(null);
				if (!entry || root === null) return;
				api("native", {
					action: "reveal",
					root,
					rel: entry.rel
				}).then((r) => {
					if (!r.ok) showFlash(tr("reveal.fail") + (r.error ?? ""));
				}).catch((err) => showFlash(tr("reveal.fail") + String(err?.message ?? err)));
			};
			const revealLabel = nativeFm === "finder" ? tr("row.menu.reveal.finder") : nativeFm === "explorer" ? tr("row.menu.reveal.explorer") : tr("row.menu.reveal");
			const previewInSidebar = (ev) => {
				ev.stopPropagation();
				const entry = ctxMenu?.entry;
				setCtxMenu(null);
				if (!entry) return;
				const sessionId = readCurrentSessionId?.();
				if (sessionId === void 0) {
					showFlash(tr("preview.noSession"));
					return;
				}
				if (sidebarRightSvc === null) {
					showFlash(tr("preview.unavailable"));
					return;
				}
				try {
					sidebarRightSvc.openResource(fileAddressFor(sessionId, entry.path));
				} catch (err) {
					showFlash(tr("preview.fail") + String(err?.message ?? err));
				}
			};
			const recentItem = workspaces.find((w) => w.workspaceId === wsState.recentWorkspaceId);
			const firstItem = workspaces[0];
			(0, react.useEffect)(() => {
				if (root !== null) return;
				const cand = cwd ?? recentItem?.path ?? firstItem?.path;
				if (cand) setRoot(cand);
			}, [
				root,
				cwd,
				wsState.state,
				recentItem,
				firstItem
			]);
			const knownRoots = /* @__PURE__ */ new Set();
			if (cwd) knownRoots.add(cwd);
			for (const w of workspaces) knownRoots.add(w.path);
			(0, react.useEffect)(() => {
				if (root === null || knownRoots.has(root)) return;
				setRoot(cwd ?? workspaces[0]?.path ?? null);
			}, [
				root,
				cwd,
				wsState.items
			]);
			const loadDir = (0, react.useCallback)(async (r, rel) => {
				setDirs((d) => ({
					...d,
					[rel]: {
						loading: true,
						error: null,
						entries: d[rel]?.entries ?? [],
						truncated: false
					}
				}));
				try {
					const res = await api("list", {
						path: r,
						rel
					});
					if (!res.ok) throw new Error(res.error ?? "unknown");
					setDirs((d) => ({
						...d,
						[rel]: {
							loading: false,
							error: null,
							entries: res.entries ?? [],
							truncated: res.truncated === true
						}
					}));
				} catch (err) {
					setDirs((d) => ({
						...d,
						[rel]: {
							loading: false,
							error: String(err?.message ?? err),
							entries: [],
							truncated: false
						}
					}));
				}
			}, []);
			(0, react.useEffect)(() => {
				if (root === null) return;
				setDirs({});
				setExpanded({});
				setPreview(null);
				setSelected(/* @__PURE__ */ new Set());
				setSelAnchor(null);
				loadDir(root, "");
				setActiveRoot(root);
				return () => setActiveRoot(null);
			}, [root, loadDir]);
			(0, react.useEffect)(() => {
				if (root === null) return;
				loadDir(root, "");
				Object.keys(expanded).forEach((rel) => {
					if (rel !== "") loadDir(root, rel);
				});
				invalidateFileCache();
			}, [c.hideNoise]);
			const toggle = (rel) => {
				const willExpand = !expanded[rel];
				setExpanded((e) => {
					const n = { ...e };
					if (willExpand) n[rel] = true;
					else delete n[rel];
					return n;
				});
				if (willExpand && root) loadDir(root, rel);
			};
			const refresh = () => {
				if (root === null) return;
				loadDir(root, "");
				Object.keys(expanded).forEach((rel) => {
					if (rel !== "") loadDir(root, rel);
				});
			};
			const refPath = (entry) => c.refStyle === "relative" && root === cwd ? entry.rel : entry.path;
			/** 生成 @引用 文本:目录带 / 后缀,文件带扩展名 */
			const refAt = (entry) => entry.type === "directory" ? `@${refPath(entry)}/` : `@${refPath(entry)}`;
/* ==== local patch: ref line range (v10) ==== */
			const __dwbRowOf = (pre, node) => {
				if (!pre || !node) return -1;
				let el = node.nodeType === 1 ? node : node.parentElement;
				while (el && el !== pre) {
					if (el.classList && el.classList.contains("_dwb-ln")) return Number(el.getAttribute("data-row")) - 1;
					el = el.parentElement;
				}
				return -1;
			};
			const __dwbLineRange = () => {
				try {
					const pre = document.querySelector("[class*=dwb-preview-pre]");
					const sel = window.getSelection();
					if (!pre || !sel || sel.rangeCount === 0 || sel.isCollapsed) return "";
					const range = sel.getRangeAt(0);
					if (!pre.contains(range.startContainer) || !pre.contains(range.endContainer)) return "";
					if (range.toString().trim() === "") return "";
					const offset = pre.__dwbOffset || 0;
					const rows = pre.querySelectorAll("._dwb-ln");
					if (rows.length > 0) {
						let a = __dwbRowOf(pre, range.startContainer);
						let b = __dwbRowOf(pre, range.endContainer);
						if (b < 0) b = a;
						if (a >= 0) {
							if (a > b) {
								const t = a;
								a = b;
								b = t;
							}
							return a === b ? "L" + (offset + a + 1) : "L" + (offset + a + 1) + "-" + (offset + b + 1);
						}
					}
					const head = document.createRange();
					head.selectNodeContents(pre);
					head.setEnd(range.startContainer, range.startOffset);
					const from = head.toString().split(String.fromCharCode(10)).length + offset;
					const to = from + range.toString().split(String.fromCharCode(10)).length - 1;
					return from === to ? "L" + from : "L" + from + "-" + to;
				} catch (_) {
					return "";
				}
			};
			const loadPreviewPage = (0, react.useCallback)(async (entry, page, keepMode = false) => {
				setPreview((prev) => ({
					entry,
					loading: true,
					data: null,
					error: null,
					page,
					mode: keepMode && prev?.entry.rel === entry.rel ? prev.mode : "preview",
					editContent: keepMode && prev?.entry.rel === entry.rel ? prev.editContent : "",
					dirty: keepMode && prev?.entry.rel === entry.rel ? prev.dirty : false,
					saving: false,
					saveError: null
				}));
				try {
					const res = await api("peek", {
						root: root ?? "",
						rel: entry.rel,
						offset: page * c.peekLines,
						limit: 4000
					});
					if (!res.ok) throw new Error(res.error ?? "unknown");
					setPreview((prev) => ({
						entry,
						loading: false,
						data: res,
						error: null,
						page,
						mode: prev?.entry.rel === entry.rel ? prev.mode : "preview",
						editContent: prev?.entry.rel === entry.rel ? prev.editContent : "",
						dirty: prev?.entry.rel === entry.rel ? prev.dirty : false,
						saving: false,
						saveError: null
					}));
				} catch (err) {
					setPreview((prev) => ({
						entry,
						loading: false,
						data: null,
						error: String(err?.message ?? err),
						page,
						mode: prev?.entry.rel === entry.rel ? prev.mode : "preview",
						editContent: prev?.entry.rel === entry.rel ? prev.editContent : "",
						dirty: prev?.entry.rel === entry.rel ? prev.dirty : false,
						saving: false,
						saveError: null
					}));
				}
			}, [root, c.peekLines]);
			const openPreview = (entry) => {
				loadPreviewPage(entry, 0);
			};
			const previewPrev = () => {
				if (preview && preview.page > 0 && !preview.loading) loadPreviewPage(preview.entry, preview.page - 1);
			};
			const previewNext = () => {
				if (preview && preview.data?.hasMore && !preview.loading) loadPreviewPage(preview.entry, preview.page + 1);
			};
/* ==== local patch: auto-refresh & git (v8) ==== */
			const __dwbPreviewRef = (0, react.useRef)(null);
			__dwbPreviewRef.current = preview;
			const __dwbGitRef = (0, react.useRef)(null);
			const __dwbPaintGit = () => {
				try {
					const head = document.querySelector("[class*=dwb-preview-head]");
					if (!head) return;
					const info = __dwbGitRef.current;
					let node = head.querySelector(".__dwb-git");
					if (!info || info.git !== true) {
						if (node) node.remove();
						return;
					}
					if (!node) {
						node = document.createElement("span");
						node.className = "__dwb-git";
						const meta = head.querySelector("[class*=dwb-preview-meta]");
						if (meta && meta.nextSibling) head.insertBefore(node, meta.nextSibling);
						else head.appendChild(node);
					}
					const parts = [];
					if (info.branch) parts.push(info.branch);
					if (info.commit) parts.push(info.commit.hash + " " + info.commit.subject + " · " + info.commit.when);
					if (info.dirty) parts.push("未提交");
					const text = parts.join(" · ");
					node.textContent = text;
					node.title = text;
				} catch (_) {}
			};
			(0, react.useEffect)(() => {
				const entry = preview && preview.entry;
				if (root === null || !entry) {
					__dwbGitRef.current = null;
					__dwbPaintGit();
					return;
				}
				let alive = true;
				api("git", { root: root ?? "", rel: entry.rel }).then((res) => {
					if (!alive) return;
					__dwbGitRef.current = res && res.ok ? res : { git: false };
					__dwbPaintGit();
				}).catch(() => {});
				return () => {
					alive = false;
				};
			}, [root, preview && preview.entry && preview.entry.rel, api]);
			(0, react.useEffect)(() => {
				if (root === null) return;
				const __dwbTimer = setInterval(async () => {
					const p = __dwbPreviewRef.current;
					if (!p || p.loading || p.error || !p.data || p.mode === "edit") return;
					if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
					__dwbPaintGit();
					try {
						const probe = await api("peek", { root: root ?? "", rel: p.entry.rel, offset: 0, limit: 1 });
						if (!probe || !probe.ok) return;
						const sizeSame = typeof p.data.size === "number" && typeof probe.size === "number" && p.data.size === probe.size;
						const linesSame = (p.data.lineCount ?? 0) === (probe.lineCount ?? 0);
						if (sizeSame && linesSame) return;
						const res = await api("peek", { root: root ?? "", rel: p.entry.rel, offset: p.page * c.peekLines, limit: 4000 });
						if (!res || !res.ok) return;
						if (typeof p.data.content === "string" && typeof res.content === "string" && p.data.content === res.content) return;
						const now = __dwbPreviewRef.current;
						if (!now || now.entry.rel !== p.entry.rel || now.mode === "edit") return;
						setPreview((prev) => prev && prev.entry && prev.entry.rel === p.entry.rel ? { ...prev, data: res, error: null, loading: false } : prev);
						if (typeof __dwbToast === "function") __dwbToast("文件已更新 · 已重载");
					} catch (_) {}
				}, 2500);
				return () => clearInterval(__dwbTimer);
			}, [root, c.peekLines, api]);
/* ==== end local patch: auto-refresh & git (v8) ==== */			const insertContent = async () => {
				if (!preview || preview.loading || preview.error || !preview.data || root === null) return;
				const d = preview.data;
				if (d.binary || (d.size ?? 0) > 32768) return;
				const res = await api("peek", {
					root,
					rel: preview.entry.rel,
					whole: true
				});
				if (!res.ok || res.content == null) return;
				const b = getBridge();
				if (b) b.insert(res.content);
			};
			const enterEditMode = async () => {
				if (!preview || preview.loading || preview.error || !preview.data || root === null) return;
				const d = preview.data;
				let fullContent = d.content ?? "";
				if (d.binary || (d.size ?? 0) > 4194304) return;
				if (d.lineCount != null && d.lineCount > c.peekLines) {
					const res = await api("peek", {
						root,
						rel: preview.entry.rel,
						whole: true
					});
					if (!res.ok || res.content == null) return;
					fullContent = res.content;
				}
				setPreview((prev) => prev ? {
					...prev,
					mode: "edit",
					editContent: fullContent,
					dirty: false,
					saveError: null
				} : prev);
			};
			const updateEditContent = (content) => {
				setPreview((prev) => prev ? {
					...prev,
					editContent: content,
					dirty: true
				} : prev);
			};
			const saveFile = async () => {
				if (!preview || !root || preview.mode !== "edit") return;
				setPreview((prev) => prev ? {
					...prev,
					saving: true,
					saveError: null
				} : prev);
				try {
					const res = await api("write", {
						root,
						rel: preview.entry.rel,
						content: preview.editContent,
						expectedSize: preview.entry.size
					});
					if (!res.ok) {
						if (res.error === "file-changed") setPreview((prev) => prev ? {
							...prev,
							saving: false,
							saveError: tr("edit.save.fail") + "文件已被外部修改"
						} : prev);
						else setPreview((prev) => prev ? {
							...prev,
							saving: false,
							saveError: tr("edit.save.fail") + (res.error ?? "unknown")
						} : prev);
						return;
					}
					setPreview((prev) => prev ? {
						...prev,
						saving: false,
						saveError: null,
						dirty: false,
						mode: "preview",
						entry: {
							...prev.entry,
							size: res.size ?? prev.entry.size
						}
					} : prev);
					if (root) loadDir(root, "");
				} catch (err) {
					setPreview((prev) => prev ? {
						...prev,
						saving: false,
						saveError: tr("edit.save.fail") + String(err?.message ?? err)
					} : prev);
				}
			};
			const discardEdit = () => {
				if (preview?.dirty && !window.confirm(tr("edit.confirm.discard"))) return;
				setPreview((prev) => prev ? {
					...prev,
					mode: "preview",
					editContent: "",
					dirty: false,
					saveError: null
				} : prev);
			};
			const cancelEdit = () => {
				setPreview((prev) => prev ? {
					...prev,
					mode: "preview",
					editContent: "",
					dirty: false,
					saveError: null
				} : prev);
			};
			const onDragStart = (ev, entry) => {
				ev.dataTransfer.setData("text/plain", entry.type === "directory" ? entry.name : refAt(entry));
				ev.dataTransfer.setData(MARKER, JSON.stringify({
					root,
					rel: entry.rel,
					name: entry.name,
					type: entry.type
				}));
				ev.dataTransfer.effectAllowed = "copy";
				props.onDraggingChange(entry.type === "directory" ? "dir" : "file");
			};
			const addWorkspace = async () => {
				const ws = svc("workspaces");
				if (ws === null) {
					console.warn("[dsh-workbench-panel] workspaces service unavailable");
					return;
				}
				try {
					const p = await pickDirectory();
					if (!p) return;
					const v = await ws.create({ path: p });
					if (v?.path) setRoot(v.path);
				} catch (err) {
					console.warn("addWorkspace failed", String(err?.message ?? err));
				}
			};
			const q = filter.trim().toLowerCase();
			const [searchFiles, setSearchFiles] = (0, react.useState)([]);
			const [searchLoading, setSearchLoading] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (q === "" || !root) {
					setSearchFiles([]);
					return;
				}
				let cancelled = false;
				setSearchLoading(true);
				fetchAllFiles(root).then((files) => {
					if (!cancelled) {
						setSearchFiles(files);
						setSearchLoading(false);
					}
				});
				return () => {
					cancelled = true;
				};
			}, [q, root]);
			const [contentHits, setContentHits] = (0, react.useState)([]);
			const [contentLoading, setContentLoading] = (0, react.useState)(false);
			const [contentTruncated, setContentTruncated] = (0, react.useState)(false);
			const contentSeq = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				const seq = ++contentSeq.current;
				if (q === "" || !root) {
					setContentHits([]);
					setContentLoading(false);
					setContentTruncated(false);
					return;
				}
				setContentLoading(true);
				const timer = setTimeout(() => {
					api("search", {
						root,
						q
					}).then((res) => {
						if (contentSeq.current !== seq) return;
						setContentHits(res.ok && Array.isArray(res.hits) ? res.hits : []);
						setContentTruncated(res.truncated === true);
						setContentLoading(false);
					}).catch(() => {
						if (contentSeq.current === seq) setContentLoading(false);
					});
				}, 300);
				return () => clearTimeout(timer);
			}, [q, root]);
			const collectAllMatches = (out) => {
				for (const f of searchFiles) if (f.name.toLowerCase().includes(q) || f.rel.toLowerCase().includes(q)) out.push({
					name: f.name,
					type: f.type,
					path: f.path,
					rel: f.rel,
					size: null
				});
			};
			const flatVisible = () => {
				if (q !== "") {
					const hits = [];
					collectAllMatches(hits);
					return hits;
				}
				const out = [];
				const walk = (rel) => {
					const data = dirs[rel];
					if (!data) return;
					for (const entry of data.entries) {
						out.push(entry);
						if (entry.type === "directory" && expanded[entry.rel]) walk(entry.rel);
					}
				};
				walk("");
				return out;
			};
			const onRowClick = (ev, entry) => {
				const isDir = entry.type === "directory";
				if (ev.shiftKey || ev.metaKey || ev.ctrlKey) {
					ev.preventDefault();
					if (ev.shiftKey && selAnchor !== null) {
						const list = flatVisible();
						const a = list.findIndex((e) => e.rel === selAnchor);
						const b = list.findIndex((e) => e.rel === entry.rel);
						if (a >= 0 && b >= 0) {
							const [lo, hi] = a < b ? [a, b] : [b, a];
							const range = list.slice(lo, hi + 1).map((e) => e.rel);
							setSelected((prev) => /* @__PURE__ */ new Set([...prev, ...range]));
						}
					} else setSelected((prev) => {
						const n = new Set(prev);
						if (n.has(entry.rel)) n.delete(entry.rel);
						else n.add(entry.rel);
						return n;
					});
					setSelAnchor(entry.rel);
				} else if (isDir) toggle(entry.rel);
				else insertMarker(entry);
			};
			const insertSelected = async () => {
				const b = getBridge();
				if (!b) return;
				const rels = new Set(selected);
				const list = flatVisible().filter((e) => rels.has(e.rel));
				const parts = [];
				for (const e of list) parts.push(refAt(e));
				if (parts.length > 0) b.insert(parts.join("\n"));
				setSelected(/* @__PURE__ */ new Set());
				setSelAnchor(null);
			};
			const rowFor = (entry, depth, isExp) => {
				const isDir = entry.type === "directory";
				const isSel = selected.has(entry.rel);
				const isPreviewActive = preview?.entry.rel === entry.rel;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					role: "button",
					tabIndex: 0,
					className: C("dwb-row") + (isDir ? ` ${C("dwb-row-dir")}` : ` ${C("dwb-row-file")}`) + (isSel ? ` ${C("dwb-row-sel")}` : "") + (isPreviewActive ? ` ${C("dwb-row-active")}` : ""),
					style: { paddingLeft: 10 + depth * 16 },
					title: entry.path + (isDir ? "" : ` · ${tr("row.tip")}`),
					draggable: true,
					onDragStart: (ev) => onDragStart(ev, entry),
					onContextMenu: (ev) => openCtxMenu(ev, entry),
					onClick: (ev) => onRowClick(ev, entry),
					onKeyDown: (ev) => {
						if (ev.key === "Enter" || ev.key === " ") {
							ev.preventDefault();
							if (isDir) toggle(entry.rel);
							else insertMarker(entry);
						} else if (ev.key === "p" && !isDir) {
							ev.preventDefault();
							openPreview(entry);
						}
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: C("dwb-chev-slot"),
							children: isDir ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronSvg, { open: isExp }) : null
						}),
						!isDir ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: C("dwb-preview-btn") + (isPreviewActive ? ` ${C("dwb-preview-btn-on")}` : ""),
							title: tr("edit.preview.tip"),
							"aria-label": tr("edit.preview.tip"),
							onMouseDown: (e) => {
								e.preventDefault();
								e.stopPropagation();
							},
							onClick: (e) => {
								e.stopPropagation();
								openPreview(entry);
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 16 16",
								width: 15,
								height: 15,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
									d: "M1.5 8s2.6-4.5 6.5-4.5S14.5 8 14.5 8 11.9 12.5 8 12.5 1.5 8 1.5 8zM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: 1.3,
									strokeLinejoin: "round"
								})
							})
						}) : null,
						iconFor(entry, isExp),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: C("dwb-name"),
							children: entry.name
						}),
						!isDir && c.showSize && entry.size != null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: C("dwb-size"),
							children: fmtSize(entry.size)
						}) : null,
						!isDir && isPreviewActive ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-row-preview-dot") }) : null
					]
				}, entry.rel);
			};
			const renderTree = (rel, depth) => {
				const data = dirs[rel];
				if (!data) return [];
				const rows = [];
				for (const entry of data.entries) {
					const isExp = entry.type === "directory" && !!expanded[entry.rel];
					rows.push(rowFor(entry, depth, isExp));
					if (isExp) rows.push(...renderTree(entry.rel, depth + 1));
				}
				const noteKey = (tag) => `${rel}::${tag}`;
				if (data.truncated) rows.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-note"),
					children: tr("truncated", { n: data.entries.length })
				}, noteKey("trunc")));
				if (data.loading) rows.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-note"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-spin") }), tr("loading")]
				}, noteKey("load")));
				if (data.error) rows.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-note dwb-note-err"),
					children: [tr("load.fail"), data.error]
				}, noteKey("err")));
				return rows;
			};
			const contentRowFor = (hit) => {
				const entry = {
					name: hit.name,
					type: "file",
					rel: hit.rel,
					path: root ? root.replace(/\/+$/, "") + "/" + hit.rel : hit.rel,
					size: null
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					role: "button",
					tabIndex: 0,
					className: C("dwb-row") + ` ${C("dwb-row-file")} ${C("dwb-crow")}`,
					title: entry.path + ` · L${hit.line} · ${tr("row.tip")}`,
					draggable: true,
					onDragStart: (ev) => onDragStart(ev, entry),
					onContextMenu: (ev) => openCtxMenu(ev, entry),
					onClick: () => insertMarker(entry),
					onKeyDown: (ev) => {
						if (ev.key === "Enter" || ev.key === " ") {
							ev.preventDefault();
							insertMarker(entry);
						}
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-chev-slot") }),
						iconFor(entry, false),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: C("dwb-name"),
							children: hit.name
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: C("dwb-crow-line"),
							children: [":", hit.line]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: C("dwb-crow-snippet"),
							children: [
								hit.text.slice(0, hit.start),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("mark", {
									className: C("dwb-mark"),
									children: hit.text.slice(hit.start, hit.end)
								}),
								hit.text.slice(hit.end)
							]
						})
					]
				}, `c:${hit.rel}:${hit.line}`);
			};
			let body;
			if (q !== "") {
				const hits = [];
				collectAllMatches(hits);
				const none = !contentLoading && hits.length === 0 && contentHits.length === 0;
				body = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-note"),
						children: tr("hit.name", { n: hits.length })
					}),
					hits.map((h) => rowFor(h, 0, false)),
					contentLoading ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-note"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-spin") }), tr("hit.content.load")]
					}) : null,
					!contentLoading && contentHits.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-note"),
						children: [tr("hit.content", { n: contentHits.length }), contentTruncated ? ` · ${tr("truncated", { n: contentHits.length })}` : ""]
					}), contentHits.map((h) => contentRowFor(h))] }) : null,
					none ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-empty"),
						children: tr("hit.none", { q: filter })
					}) : null
				] });
			} else if (root === null) body = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-empty"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-empty-ico"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 16 16",
							width: 17,
							height: 17,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: FOLDER_D,
								fill: "currentColor"
							})
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: tr("empty.title") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: C("dwb-addbtn"),
						onClick: () => void addWorkspace(),
						children: tr("empty.add")
					})
				]
			});
			else body = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: renderTree("", 0) });
			const options = [];
			if (cwd) options.push({
				value: cwd,
				label: `${tr("ws.current")} · ${basename(cwd)}`
			});
			for (const w of workspaces) options.push({
				value: w.path,
				label: `${w.title} · ${w.path}`
			});
			const seen = /* @__PURE__ */ new Set();
			const uniqOptions = options.filter((o) => seen.has(o.value) ? false : (seen.add(o.value), true));
			const rootLabel = root ? basename(root) : "";
			let pv = null;
			if (preview) {
				const d = preview.data;
				const isEdit = preview.mode === "edit";
				const canInline = !preview.loading && !preview.error && !!d && !d.binary && (d.size ?? 0) <= 32768;
				const canEdit = !preview.loading && !preview.error && !!d && !d.binary && (d.size ?? 0) <= 4194304;
				const metaBits = [];
				if (preview.entry.size != null) metaBits.push(fmtSize(preview.entry.size));
				if (d?.lineCount != null && d.lineCount > 0) metaBits.push(tr("preview.lines", { n: d.lineCount }));
				if (!isEdit && (preview.page > 0 || d?.hasMore === true)) metaBits.push(tr("preview.page", { n: preview.page + 1 }));
				if (isEdit && preview.dirty) metaBits.push(tr("edit.dirty"));
				let contentArea;
				if (preview.loading) contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-note"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-spin") }), tr("read")]
				});
				else if (preview.error) contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-note dwb-note-err"),
					children: [tr("read.fail"), preview.error]
				});
				else if (d?.binary) contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-note"),
					children: tr("binary")
				});
				else if (isEdit) contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
					className: C("dwb-editor"),
					value: preview.editContent,
					onChange: (e) => updateEditContent(e.target.value),
					spellCheck: false
				});
				else contentArea = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: C("dwb-preview-pre"),
					dangerouslySetInnerHTML: { __html: dwbHighlight(d?.content ?? "", preview.entry.name) },
					ref: (node) => {
						if (node) {
							node.__dwbOffset = (d?.startLine ?? preview.page * c.peekLines) || 0;
							node.__dwbRaw = null;
							if (typeof globalThis.__dwbBindPre === "function") globalThis.__dwbBindPre(node, refAt(preview.entry), (t) => {
								const b = getBridge();
								if (b) b.insert(t);
							});
						}
					}
				});
				pv = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-preview-panel"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: C("dwb-preview-head"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: C("dwb-preview-name"),
									children: preview.entry.name
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: C("dwb-preview-meta"),
									children: metaBits.join(" · ")
								}),
								isEdit ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									preview.saving ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: C("dwb-edit-saving"),
										children: tr("edit.saving")
									}) : null,
									preview.saveError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: C("dwb-edit-saveerr"),
										children: preview.saveError
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-prevbtn"),
										onClick: () => void saveFile(),
										disabled: preview.saving || !preview.dirty,
										children: tr("edit.save")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-prevbtn"),
										onClick: discardEdit,
										children: tr("edit.discard")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-prevbtn"),
										style: {
											width: 28,
											padding: 0
										},
										onClick: cancelEdit,
										title: tr("edit.cancel"),
										"aria-label": tr("edit.cancel"),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											width: 13,
											height: 13,
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
												d: "M4 4l8 8M12 4l-8 8",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: 1.5,
												strokeLinecap: "round"
											})
										})
									})
								] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-pager-btn"),
										disabled: preview.page === 0 || preview.loading,
										onClick: previewPrev,
										title: tr("preview.prev"),
										"aria-label": tr("preview.prev"),
										children: "‹"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-pager-btn"),
										disabled: d?.hasMore !== true || preview.loading,
										onClick: previewNext,
										title: tr("preview.next"),
										"aria-label": tr("preview.next"),
										children: "›"
									}),
									canEdit ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-prevbtn"),
										onClick: () => void enterEditMode(),
										children: tr("edit")
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: C("dwb-icobtn"),
										onClick: () => setPreview(null),
										title: tr("close.preview"),
										"aria-label": tr("close.preview"),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											width: 13,
											height: 13,
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
												d: "M4 4l8 8M12 4l-8 8",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: 1.5,
												strokeLinecap: "round"
											})
										})
									})
								] })
							]
						}),
						contentArea,
						!isEdit ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: C("dwb-preview-actions"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: C("dwb-prevbtn"),
								onClick: () => insertMarker(preview.entry),
								children: tr("btn.ref")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: C("dwb-prevbtn"),
								disabled: !canInline,
								title: canInline ? tr("btn.content.tip") : tr("btn.content.no"),
								onClick: () => void insertContent(),
								children: tr("btn.content")
							})]
						}) : null
					]
				});
			}
			const filesBody = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-selrow"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
						className: C("dwb-sel"),
						value: root ?? "",
						onChange: (e) => setRoot(e.target.value),
						children: uniqOptions.map((o) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
							value: o.value,
							children: o.label
						}, o.value))
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: C("dwb-addbtn"),
						onClick: () => void addWorkspace(),
						title: tr("add.ws"),
						children: "+"
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-filterrow"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: C("dwb-filter"),
						type: "text",
						value: filter,
						placeholder: tr("search.ph"),
						onChange: (e) => setFilter(e.target.value)
					}), filter !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: C("dwb-filter-clear"),
						onClick: () => setFilter(""),
						title: tr("close"),
						"aria-label": tr("close"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 16 16",
							width: 12,
							height: 12,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M4 4l8 8M12 4l-8 8",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: 1.5,
								strokeLinecap: "round"
							})
						})
					}) : null]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-hintline"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "↩" }), tr("hint")]
				}),
				flash !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-note"),
					children: flash
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-tree"),
					children: body
				}),
				selected.size > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-selbar"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: C("dwb-selbar-count"),
							children: tr("sel.count", { n: selected.size })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: C("dwb-prevbtn"),
							onClick: () => void insertSelected(),
							children: tr("sel.insert")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: C("dwb-prevbtn"),
							onClick: () => {
								setSelected(/* @__PURE__ */ new Set());
								setSelAnchor(null);
							},
							children: tr("sel.clear")
						})
					]
				}) : null,
				ctxMenu !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: C("dwb-ctx"),
					role: "menu",
					style: {
						left: ctxMenu.x,
						top: ctxMenu.y
					},
					onClick: (ev) => ev.stopPropagation(),
					onContextMenu: (ev) => ev.preventDefault(),
					children: [
						sidebarRightSvc !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							role: "menuitem",
							className: C("dwb-ctx-item"),
							onClick: previewInSidebar,
							children: tr("row.menu.sidebarPreview")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							role: "menuitem",
							className: C("dwb-ctx-item"),
							onClick: copyPath,
							children: tr("row.menu.copy")
						}),
						nativeFm !== null && nativeFm !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							role: "menuitem",
							className: C("dwb-ctx-item"),
							onClick: revealEntry,
							children: revealLabel
						}) : null
					]
				}) : null
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-panel"),
				ref: (el) => {
					if (el?.parentElement) {
						const expanded = !!pv;
						el.parentElement.style.width = expanded ? `calc(var(--dwb-base-w, 384px) + 340px)` : `var(--dwb-base-w, 384px)`;
					}
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-head"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: C("dwb-head-ico"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 16 16",
									width: 17,
									height: 17,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
										d: FOLDER_D,
										fill: "currentColor"
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: C("dwb-title"),
								children: [tr("panel.title"), rootLabel ? ` · ${rootLabel}` : ""]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: C("dwb-icobtn"),
								onClick: refresh,
								title: tr("refresh"),
								"aria-label": tr("refresh"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 16 16",
									width: 14,
									height: 14,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
										d: "M13.5 8a5.5 5.5 0 1 1-1.61-3.89M13.5 1.5v3h-3",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: 1.5,
										strokeLinecap: "round"
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: C("dwb-icobtn"),
								onClick: closeDrawer,
								title: tr("close"),
								"aria-label": tr("close"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 16 16",
									width: 14,
									height: 14,
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
										d: "M4 4l8 8M12 4l-8 8",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: 1.5,
										strokeLinecap: "round"
									})
								})
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-tabs"),
						role: "tablist",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "files",
							className: C("dwb-tab") + (tab === "files" ? ` ${C("dwb-tab-on")}` : ""),
							onClick: () => setTab("files"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TabFolderSvg, {}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: tr("tab.files") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: C("dwb-tab-ind") })
							]
						}), (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "term",
							className: C("dwb-tab") + (tab === "term" ? " " + C("dwb-tab-on") : ""),
							onClick: () => setTab("term"),
							children: [
								(0, react_jsx_runtime.jsx)("span", { children: "终端" }),
								(0, react_jsx_runtime.jsx)("span", { className: C("dwb-tab-ind") })
							]
						})]
					}),
					tab === "files" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-body"),
						children: [pv ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: C("dwb-preview-slot"),
							children: pv
						}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: C("dwb-tree-col"),
							children: filesBody
						})]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: C("dwb-tabbody"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TerminalView, { root: root ?? getEffectiveRoot() })
					})
				]
			});
		}
		function TerminalView(props) {
			const h = react.createElement;
			const [cmd, setCmd] = (0, react.useState)("");
			const [out, setOut] = (0, react.useState)("");
			const [busy, setBusy] = (0, react.useState)(false);
			const [shell, setShell] = (0, react.useState)("powershell");
			const [history, setHistory] = (0, react.useState)([]);
			const idRef = (0, react.useRef)(0);
			const sizeRef = (0, react.useRef)(0);
			const outRef = (0, react.useRef)(null);
			const timerRef = (0, react.useRef)(null);
			const stopPoll = () => {
				if (timerRef.current) {
					clearInterval(timerRef.current);
					timerRef.current = null;
				}
			};
			(0, react.useEffect)(() => stopPoll, []);
			(0, react.useEffect)(() => {
				const el = outRef.current;
				if (el) el.scrollTop = el.scrollHeight;
			}, [out]);
			const dwbCleanText = (s) => String(s)
				.replace(/\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\|$)/g, "")
				.replace(/\u001b\[[0-9;?<=>!]*[ -\/]*[@-~]/g, "")
				.replace(/\u001b[@-Z\\-_]/g, "")
				.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001a\u001c-\u001f\u007f]/g, "")
				.replace(/\r\n/g, "\n")
				.replace(/\r/g, "\n");
			const append = (text) => setOut((prev) => {
				const next = prev + dwbCleanText(text);
				return next.length > 200000 ? next.slice(next.length - 150000) : next;
			});
			const poll = async () => {
				const id = idRef.current;
				if (!id) return;
				try {
					const r = await api("exec", { action: "poll", id, since: sizeRef.current });
					if (!r || !r.ok) {
						stopPoll();
						setBusy(false);
						return;
					}
					if (typeof r.size === "number" && r.size < sizeRef.current) sizeRef.current = 0;
					if (r.out) {
						sizeRef.current += r.out.length;
						append(r.out);
					}
					if (r.done) {
						stopPoll();
						setBusy(false);
					}
				} catch (e) {
					stopPoll();
					setBusy(false);
				}
			};
			const run = async () => {
				const text = cmd.trim();
				if (!text || busy) return;
				setCmd("");
				setHistory((prev) => prev[prev.length - 1] === text ? prev : prev.concat(text).slice(-30));
				append("\n$ " + text + "\n");
				setBusy(true);
				try {
					const r = await api("exec", { action: "start", root: props.root || "", cmd: text, shell });
					if (!r || !r.ok) {
						append("[启动失败] " + ((r && r.error) || "unknown") + "\n");
						setBusy(false);
						return;
					}
					idRef.current = r.id;
					sizeRef.current = 0;
					stopPoll();
					timerRef.current = setInterval(poll, 400);
					poll();
				} catch (e) {
					append("[启动失败] " + String((e && e.message) || e) + "\n");
					setBusy(false);
				}
			};
			const kill = async () => {
				const id = idRef.current;
				if (id) {
					try { await api("exec", { action: "kill", id }); } catch (e) {}
				}
				stopPoll();
				setBusy(false);
				append("\n[已停止]\n");
			};
			const onKeyDown = (ev) => {
				if (ev.key === "Enter" && !ev.shiftKey) {
					ev.preventDefault();
					run();
				}
			};
			const onKeyUp = (ev) => {
				if (ev.key === "ArrowUp" && history.length > 0) {
					ev.preventDefault();
					setCmd(history[history.length - 1]);
				}
			};
			const bar = h("div", { className: "dwb-tb" },
				h("span", { className: "dwb-tcwd", title: props.root || "" }, props.root || ""),
				h("select", {
					className: "dwb-tsel",
					value: shell,
					disabled: busy,
					onChange: (e) => setShell(e.target.value)
				},
					h("option", { value: "powershell", key: "ps" }, "PowerShell"),
					h("option", { value: "cmd", key: "cmd" }, "cmd")
				),
				busy ? h("button", { className: "dwb-tbtn", type: "button", onClick: kill, key: "kill" }, "停止") : null,
				h("button", { className: "dwb-tbtn", type: "button", onClick: () => setOut(""), disabled: busy, key: "clr" }, "清空")
			);
			const row = h("div", { className: "dwb-trow" },
				h("input", {
					className: "dwb-tin",
					placeholder: "输入命令后回车，例如 npm run dev",
					value: cmd,
					onChange: (e) => setCmd(e.target.value),
					onKeyDown,
					onKeyUp,
					spellCheck: false,
					autoComplete: "off"
				}),
				h("button", {
					className: "dwb-tbtn dwb-tbtn-go",
					type: "button",
					onClick: run,
					disabled: busy || !cmd.trim()
				}, "运行")
			);
			return h("div", { className: "dwb-term" }, bar, h("pre", { className: "dwb-tout", ref: outRef }, out || "（输出会显示在这里；命令在项目根目录执行）"), row);
		}

		/* ==== local: terminal css ==== */
		(function () {
			if (typeof document === "undefined") return;
			if (document.getElementById("dwb-term-style")) return;
			const st = document.createElement("style");
			st.id = "dwb-term-style";
			st.textContent = ".dwb-term{display:flex;flex-direction:column;gap:6px;min-height:0;flex:1 1 auto;padding:6px 10px 10px}.dwb-tb{display:flex;align-items:center;gap:6px;flex:none}.dwb-tcwd{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:var(--dsw-alias-label-caption,#8a8a8a)}.dwb-tout{flex:1 1 auto;min-height:140px;margin:0;overflow:auto;font-family:'Cascadia Mono',Consolas,'Courier New',monospace;font-size:12px;line-height:1.5;white-space:pre-wrap;word-break:break-word;background:rgba(0,0,0,.32);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:8px;color:#d8dee9}.dwb-trow{display:flex;align-items:center;gap:6px;flex:none}.dwb-tin{flex:1 1 auto;min-width:0;height:30px;padding:0 9px;font:inherit;font-size:12px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;outline:none}.dwb-tin:focus{border-color:rgba(120,170,255,.6)}.dwb-tbtn{height:28px;padding:0 10px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:12px;cursor:pointer;flex:none}.dwb-tbtn:hover:not(:disabled){background:rgba(255,255,255,.12)}.dwb-tbtn:disabled{opacity:.45;cursor:default}.dwb-tbtn-go{background:rgba(90,150,255,.22);border-color:rgba(120,170,255,.5)}.dwb-tsel{height:28px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:12px;padding:0 6px;flex:none;color-scheme:dark}.dwb-tsel option{background:#24262b;color:#e8e8e8}";
			document.head.appendChild(st);
		})();
		/* ==== end local: terminal css ==== */

		function DrawerRoot(props) {
			const [on, setOn] = (0, react.useState)(getOpen());
			const [shown, setShown] = (0, react.useState)(getOpen());
			const [closing, setClosing] = (0, react.useState)(false);
			const [rect, setRect] = (0, react.useState)({
				top: 48,
				height: 480
			});
			const [dragKind, setDragKind] = (0, react.useState)(null);
			const [c, setC] = (0, react.useState)(getCfg());
			(0, react.useEffect)(() => subscribeOpen(setOn), []);
			(0, react.useEffect)(() => subscribeCfg(setC), []);
			(0, react.useEffect)(() => {
				if (on) {
					setClosing(false);
					setShown(false);
					const raf = requestAnimationFrame(() => setShown(true));
					return () => cancelAnimationFrame(raf);
				}
				setShown(false);
				setClosing(true);
				const t = setTimeout(() => setClosing(false), 200);
				return () => clearTimeout(t);
			}, [on]);
			(0, react.useEffect)(() => {
				const onKey = (e) => {
					if (e.key === "Escape") closeDrawer();
				};
				document.addEventListener("keydown", onKey);
				return () => document.removeEventListener("keydown", onKey);
			}, []);
			(0, react.useEffect)(() => {
				const update = () => setRect(measurePopup());
				update();
				const ro = new ResizeObserver(update);
				const header = document.querySelector("[data-slot=\"conversation.session.header\"]");
				const composer = document.querySelector("[data-composer-card]");
				if (header) ro.observe(header);
				if (composer) ro.observe(composer);
				window.addEventListener("resize", update);
				return () => {
					ro.disconnect();
					window.removeEventListener("resize", update);
				};
			}, []);
			(0, react.useEffect)(() => {
				const hasMarker = (e) => !!e.dataTransfer && Array.from(e.dataTransfer.types ?? []).includes(MARKER);
				const readPayload = (e) => {
					const raw = e.dataTransfer?.getData(MARKER) ?? "";
					try {
						return raw ? JSON.parse(raw) : null;
					} catch {
						return null;
					}
				};
				const onDragOver = (e) => {
					if (!hasMarker(e)) return;
					e.preventDefault();
					if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
				};
				const onDrop = (e) => {
					if (!hasMarker(e)) return;
					const payload = readPayload(e);
					const inComposer = !!(e.target instanceof HTMLElement ? e.target : null)?.closest("[data-composer-card] textarea");
					if (payload?.type === "directory") {
						e.preventDefault();
						e.stopPropagation();
						setDragKind(null);
						const b = getBridge();
						if (b && payload.rel) {
							const root = payload.root ?? getEffectiveRoot();
							const useRel = cfg.refStyle === "relative" && root !== null && root === activeCwd;
							const absPath = root ? `${root.replace(/\/+$/, "")}/${payload.rel}` : payload.rel;
							const p = useRel ? payload.rel : absPath;
							b.insert(`@${p}/`);
						} else if (!b) console.warn("[dsh-workbench-panel] drop: bridge not set, cannot insert directory reference");
						return;
					}
					if (inComposer) {
						setDragKind(null);
						return;
					}
					e.preventDefault();
					e.stopPropagation();
					setDragKind(null);
					const b = getBridge();
					if (b && payload?.rel) {
						const isDir = payload.type === "directory";
						const root = payload.root ?? getEffectiveRoot();
						const useRel = cfg.refStyle === "relative" && root !== null && root === activeCwd;
						const absPath = root ? `${root.replace(/\/+$/, "")}/${payload.rel}` : payload.rel;
						const p = useRel ? payload.rel : absPath;
						b.insert(isDir ? `@${p}/` : `@${p}`);
					} else if (!b) console.warn("[dsh-workbench-panel] drop: bridge not set, cannot insert file reference");
				};
				const onDragEnd = () => setDragKind(null);
				document.addEventListener("dragover", onDragOver, true);
				document.addEventListener("drop", onDrop, true);
				document.addEventListener("dragend", onDragEnd);
				return () => {
					document.removeEventListener("dragover", onDragOver, true);
					document.removeEventListener("drop", onDrop, true);
					document.removeEventListener("dragend", onDragEnd);
				};
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: C("dwb-layer"),
				children: [dragKind !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-hint"),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: C("dwb-hint-chip"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 16 16",
							width: 16,
							height: 16,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M8 3.5v6M5.7 7.2L8 9.5l2.3-2.3M3.5 12.5h9",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: 1.5,
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						}), dragKind === "dir" ? tr("drop.hint.dir") : tr("drop.hint")]
					})
				}) : null, on || closing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: C("dwb-popup") + (shown ? ` ${C("dwb-popup-on")}` : ""),
					ref: (el) => dwbPanelChrome(el),
					style: {
						top: rect.top,
						height: dwbHeight(rect.height),
						"--dwb-base-w": `${c.width}px`
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Panel, {
						...props,
						onDraggingChange: setDragKind
					})
				}) : null]
			});
		}
				/* ==== local patch: drag / dock / resize / highlight ==== */
		const DSHWE_CHROME_KEY = "dwb.chrome.v2";
		const dwbChrome = (() => {
			const base = { mode: "float", tx: 0, ty: 0, w: 0, h: 0 };
			try {
				const saved = localStorage.getItem(DSHWE_CHROME_KEY);
				if (!saved) return base;
				const v = JSON.parse(saved);
				return {
					mode: v && typeof v.mode === "string" ? v.mode : "float",
					tx: Number(v && v.tx) || 0,
					ty: Number(v && v.ty) || 0,
					w: Number(v && v.w) || 0,
					h: Number(v && v.h) || 0
				};
			} catch (_) {
				return base;
			}
		})();
		function dwbSaveChrome() {
			try { localStorage.setItem(DSHWE_CHROME_KEY, JSON.stringify(dwbChrome)); } catch (_) {}
		}
		/* ==== local: reset size on open ==== */
		var dwbCurEl = null;
		function dwbResetSizeOnOpen() {
			let dirty = false;
			if (dwbChrome.w > 0) { dwbChrome.w = 0; dirty = true; }
			if (dwbChrome.h > 0) { dwbChrome.h = 0; dirty = true; }
			if (dirty) dwbSaveChrome();
			if (dwbCurEl) {
				dwbCurEl.removeAttribute("data-dwb-w");
				dwbCurEl.style.removeProperty("--__dwb-w");
				dwbCurEl.style.height = "";
			}
		}
		subscribeOpen((isOpen) => { if (isOpen) dwbResetSizeOnOpen(); });
		/* ==== end local: reset size on open ==== */
		function dwbClampWidth(w) {
			const cap = Math.min(1600, Math.max(320, window.innerWidth - 80));
			return Math.round(Math.min(Math.max(320, w), cap));
		}
		function dwbHeight(avail) {
			const max = Math.max(160, Math.round(avail));
			const want = dwbChrome.h > 0 ? dwbChrome.h : max;
			return Math.round(Math.min(Math.max(180, want), max));
		}
		function dwbSetWidth(el, px) {
			const w = dwbClampWidth(px);
			dwbChrome.w = w;
			el.setAttribute("data-dwb-w", "");
			el.style.setProperty("--__dwb-w", w + "px");
			el.style.setProperty("--dwb-base-w", w + "px");
		}
		function dwbApplyChrome(el) {
			if (!el) return;
			if (dwbChrome.w > 0) dwbSetWidth(el, dwbChrome.w);
			if (dwbChrome.h > 0) el.style.height = dwbHeight(el.getBoundingClientRect().height || dwbChrome.h) + "px";
			if (dwbChrome.mode === "right") {
				el.style.left = "auto";
				el.style.right = "0px";
				el.style.translate = "0 0";
			} else if (dwbChrome.mode === "left") {
				el.style.right = "auto";
				el.style.left = "0px";
				el.style.translate = "0 0";
			} else {
				el.style.left = "";
				el.style.right = "";
				el.style.translate = dwbChrome.tx + "px " + dwbChrome.ty + "px";
			}
			const wg = el.__dwbGripW;
			if (wg) {
				if (dwbChrome.mode === "left") {
					wg.style.left = "auto";
					wg.style.right = "0px";
				} else {
					wg.style.right = "auto";
					wg.style.left = "0px";
				}
			}
		}
		function dwbRaf(fn) {
			let queued = false;
			let lastEvent = null;
			return (ev) => {
				lastEvent = ev;
				if (queued) return;
				queued = true;
				requestAnimationFrame(() => {
					queued = false;
					fn(lastEvent);
				});
			};
		}
		function dwbPanelChrome(el) {
			if (!el) return;
			if (el.__dwbChromeBound !== true) {
				el.__dwbChromeBound = true;
				/* ==== local: drop stale inline size ==== */
				dwbCurEl = el;
				if (dwbChrome.w <= 0) {
					el.removeAttribute("data-dwb-w");
					el.style.removeProperty("--__dwb-w");
				}
				/* ==== end local: drop stale inline size ==== */

				const head = el.querySelector("[class*=dwb-head]");
				const skip = (t) => !!(t && t.closest && t.closest("button,input,select,textarea,a,label"));
				const gripW = document.createElement("div");
				gripW.className = "__dwb-chrome-grip";
				gripW.title = "拖动调整宽度";
				el.appendChild(gripW);
				el.__dwbGripW = gripW;
				const gripH = document.createElement("div");
				gripH.className = "__dwb-chrome-grip-h";
				gripH.title = "拖动调整高度";
				el.appendChild(gripH);
				const lock = () => { document.body.style.userSelect = "none"; };
				const unlock = () => { document.body.style.userSelect = ""; };
				if (head) {
					head.style.cursor = "grab";
					head.addEventListener("pointerdown", (ev) => {
						if (ev.button !== 0 || skip(ev.target)) return;
						ev.preventDefault();
						const startX = ev.clientX;
						const startY = ev.clientY;
						const r0 = el.getBoundingClientRect();
						if (dwbChrome.mode !== "float") {
							dwbChrome.mode = "float";
							el.style.left = "";
							el.style.right = "";
							el.style.translate = "0 0";
							const rb = el.getBoundingClientRect();
							dwbChrome.tx = Math.round(r0.left - rb.left);
							dwbChrome.ty = Math.round(r0.top - rb.top);
						}
						const tx0 = dwbChrome.tx;
						const ty0 = dwbChrome.ty;
						const W = window.innerWidth;
						const H = window.innerHeight;
						const minDx = -r0.left;
						const maxDx = W - 80 - r0.left;
						const minDy = -r0.top;
						const maxDy = H - 60 - r0.top;
						head.style.cursor = "grabbing";
						el.setAttribute("data-dwb-dragging", "");
						lock();
						const move = dwbRaf((e2) => {
							let dx = e2.clientX - startX;
							let dy = e2.clientY - startY;
							dx = Math.min(Math.max(dx, minDx), Math.max(minDx, maxDx));
							dy = Math.min(Math.max(dy, minDy), Math.max(minDy, maxDy));
							dwbChrome.tx = Math.round(tx0 + dx);
							dwbChrome.ty = Math.round(ty0 + dy);
							el.style.translate = dwbChrome.tx + "px " + dwbChrome.ty + "px";
						});
						const up = () => {
							document.removeEventListener("pointermove", move);
							document.removeEventListener("pointerup", up);
							head.style.cursor = "grab";
							el.removeAttribute("data-dwb-dragging");
							unlock();
							const r = el.getBoundingClientRect();
							if (r.left <= 48) dwbChrome.mode = "left";
							else if (r.right >= window.innerWidth - 48) dwbChrome.mode = "right";
							else dwbChrome.mode = "float";
							if (dwbChrome.mode !== "float") {
								dwbChrome.tx = 0;
								dwbChrome.ty = 0;
							}
							dwbApplyChrome(el);
							dwbSaveChrome();
						};
						document.addEventListener("pointermove", move);
						document.addEventListener("pointerup", up);
					});
					head.addEventListener("dblclick", (ev) => {
						if (skip(ev.target)) return;
						ev.preventDefault();
						dwbChrome.mode = dwbChrome.mode === "float" ? "right" : "float";
						dwbChrome.tx = 0;
						dwbChrome.ty = 0;
						dwbApplyChrome(el);
						dwbSaveChrome();
					});
				}
				gripW.addEventListener("pointerdown", (ev) => {
					if (ev.button !== 0) return;
					ev.preventDefault();
					ev.stopPropagation();
					const r0 = el.getBoundingClientRect();
					el.setAttribute("data-dwb-resizing", "");
					lock();
					const move = dwbRaf((e2) => {
						const w = dwbChrome.mode === "left" ? e2.clientX - r0.left : r0.right - e2.clientX;
						dwbSetWidth(el, w);
					});
					const up = () => {
						document.removeEventListener("pointermove", move);
						document.removeEventListener("pointerup", up);
						el.removeAttribute("data-dwb-resizing");
						unlock();
						dwbSaveChrome();
					};
					document.addEventListener("pointermove", move);
					document.addEventListener("pointerup", up);
				});
				gripH.addEventListener("pointerdown", (ev) => {
					if (ev.button !== 0) return;
					ev.preventDefault();
					ev.stopPropagation();
					const r0 = el.getBoundingClientRect();
					const maxH = Math.max(180, Math.round(window.innerHeight - r0.top - 16));
					const h0 = r0.height;
					el.setAttribute("data-dwb-resizing", "");
					lock();
					const move = dwbRaf((e2) => {
						dwbChrome.h = Math.round(Math.min(Math.max(180, h0 + (e2.clientY - ev.clientY)), maxH));
						el.style.height = dwbChrome.h + "px";
					});
					const up = () => {
						document.removeEventListener("pointermove", move);
						document.removeEventListener("pointerup", up);
						el.removeAttribute("data-dwb-resizing");
						unlock();
						dwbSaveChrome();
					};
					document.addEventListener("pointermove", move);
					document.addEventListener("pointerup", up);
				});
			}
			dwbApplyChrome(el);
		}
		/* ---- syntax highlight ---- */
		const DSHWE_KW = new Set(("break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield async await type interface enum implements declare namespace readonly public private protected as satisfies infer keyof is abstract override def elif lambda pass raise except global nonlocal assert del not and or struct impl trait fn mut pub use mod match where loop unless until elsif end begin then nil func go package chan defer select range").split(/\s+/));
		const DSHWE_LIT = new Set(["true", "false", "null", "undefined", "NaN", "Infinity", "this", "self", "None", "True", "False", "nil"]);
		function dwbEscape(s) {
			return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
		}
		function dwbHighlight(text, name) {
			let src = typeof text === "string" ? text : "";
			if (!src) return "";
			const ext = (String(name || "").match(/\.([A-Za-z0-9]+)$/) || [])[1] || "";
			if (/^(png|jpg|jpeg|gif|webp|ico|bmp|pdf|zip|gz|woff2?|ttf|otf|mp4|mp3|exe|dll|node)$/i.test(ext)) return dwbEscape(src);
			const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|<!--[\s\S]*?-->)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\[\s\S])*`)|(\b0[xX][0-9a-fA-F]+\b|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([@]?[A-Za-z_$][\w$-]*)|(\n)/g;
			let out = "";
			let last = 0;
			let m;
			const put = (cls, s) => {
				out += '<span class="dwb-tok-' + cls + '">' + dwbEscape(s) + "</span>";
			};
			while ((m = re.exec(src)) !== null) {
				if (m.index > last) out += dwbEscape(src.slice(last, m.index));
				last = m.index + m[0].length;
				if (m[1] !== undefined) put("com", m[1]);
				else if (m[2] !== undefined) put("str", m[2]);
				else if (m[3] !== undefined) put("num", m[3]);
				else if (m[4] !== undefined) {
					const word = m[4];
					const prev = src[m.index - 1];
					const next = src[last];
					if (DSHWE_LIT.has(word)) put("lit", word);
					else if (DSHWE_KW.has(word)) put("kw", word);
					else if (next === "(") put("fn", word);
					else if (/^[A-Z]/.test(word)) put("type", word);
					else if (prev === "<" || prev === "/") put("tag", word);
					else if (prev === "@") put("attr", word);
					else if (prev === ".") put("prop", word);
					else out += dwbEscape(word);
				} else if (m[5] !== undefined) out += "\n";
			}
			if (last < src.length) out += dwbEscape(src.slice(last));
			return out;
		}
		/* ==== end local patch ==== */
		
		




/* ==== local patch: find-bar & select-theme (v5) ==== */
/*
 * 纯 DOM 注入：不依赖插件内部状态。
 * 1) 预览头右侧空白处挂一个「文件内查找」条（输入 + n/m + 上一个/下一个 + 关闭）
 * 2) 在 <pre> 里用 <mark> 包出命中，当前项高亮并滚动到视野中央
 * 3) 目录下拉（select）在深色主题下的配色由 CSS 前缀负责（见 css 补丁区）
 */
var __dwbFindCtl = (function () {
  if (typeof document === "undefined") return null;
  var SEL_HEAD = '[class*="dwb-preview-head"]';
  var SEL_PRE = '[class*="dwb-preview-pre"]';
  var SEL_POPUP = '[class*="dwb-popup"]';
  var CLS_BAR = "__dwb-find";
  var CLS_HIT = "__dwb-hit";
  var CLS_ON = "__dwb-hit-on";

  function unwrap(pre) {
    var marks = pre.querySelectorAll("mark." + CLS_HIT);
    if (!marks.length) return;
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      var t = document.createTextNode(m.textContent || "");
      if (m.parentNode) m.parentNode.replaceChild(t, m);
    }
    pre.normalize();
  }

  function apply(pre, query) {
    unwrap(pre);
    if (!query) return 0;
    var lq = query.toLowerCase();
    var walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (p && p.classList && p.classList.contains("dwb-ln-no")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var total = 0;
    for (var n = 0; n < nodes.length; n++) {
      var node = nodes[n];
      var text = node.nodeValue || "";
      var lower = text.toLowerCase();
      var idx = lower.indexOf(lq);
      if (idx < 0) continue;
      var frag = document.createDocumentFragment();
      var last = 0;
      while (idx >= 0) {
        if (idx > last) frag.appendChild(document.createTextNode(text.slice(last, idx)));
        var mk = document.createElement("mark");
        mk.className = CLS_HIT;
        mk.textContent = text.slice(idx, idx + query.length);
        frag.appendChild(mk);
        total += 1;
        last = idx + query.length;
        idx = lower.indexOf(lq, last);
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    }
    return total;
  }

  function buildBar() {
    var bar = document.createElement("div");
    bar.className = CLS_BAR;
    bar.setAttribute("data-dwb-find", "");

    var input = document.createElement("input");
    input.className = "__dwb-find-input";
    input.type = "text";
    input.placeholder = "文件中查找";
    input.setAttribute("aria-label", "文件中查找");
    input.spellcheck = false;

    var count = document.createElement("span");
    count.className = "__dwb-find-count";
    count.textContent = "";

    function mkBtn(text, title, tag) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "__dwb-find-btn";
      b.textContent = text;
      b.title = title;
      b.setAttribute("aria-label", title);
      if (tag) b.setAttribute(tag, "");
      return b;
    }
    var prev = mkBtn("\u2039", "上一个匹配", "data-prev");
    var next = mkBtn("\u203a", "下一个匹配", "data-next");
    var close = mkBtn("\u00d7", "关闭查找", "data-close");

    bar.appendChild(input);
    bar.appendChild(count);
    bar.appendChild(prev);
    bar.appendChild(next);
    bar.appendChild(close);
    bar.__state = { total: 0, index: -1, key: "" };
    return bar;
  }

  function highlightCurrent(pre, index) {
    var hits = pre.querySelectorAll("mark." + CLS_HIT);
    for (var i = 0; i < hits.length; i++) hits[i].classList.remove(CLS_ON);
    if (!hits.length || index < 0 || index >= hits.length) return;
    var cur = hits[index];
    cur.classList.add(CLS_ON);
    if (typeof cur.scrollIntoView === "function") {
      try {
        cur.scrollIntoView({ block: "center", inline: "nearest" });
      } catch (_) {
        cur.scrollIntoView();
      }
    }
  }

  function refresh(pre, bar, forceIndex) {
    var input = bar.querySelector(".__dwb-find-input");
    var count = bar.querySelector(".__dwb-find-count");
    var query = (input && input.value ? input.value : "").trim();
    var contentLen = (pre.textContent || "").length;
    var key = query + "\u0000" + contentLen;
    var st = bar.__state;
    if (!forceIndex && st.key === key) return;
    var keepIndex = st.index;
    var total = apply(pre, query);
    st.key = key;
    st.total = total;
    st.index = total > 0 ? (keepIndex >= 0 ? Math.min(keepIndex, total - 1) : 0) : -1;
    count.textContent = query ? (total > 0 ? st.index + 1 + "/" + total : "0/0") : "";
    highlightCurrent(pre, st.index);
  }

  function step(pre, bar, delta) {
    var st = bar.__state;
    if (st.total <= 0) return;
    var next = (st.index + delta + st.total) % st.total;
    st.index = next;
    var count = bar.querySelector(".__dwb-find-count");
    if (count) count.textContent = next + 1 + "/" + st.total;
    highlightCurrent(pre, next);
  }

  function wire(bar, getPre) {
    var input = bar.querySelector(".__dwb-find-input");
    input.addEventListener("input", function () {
      var pre = getPre();
      if (pre) refresh(pre, bar, true);
    });
    input.addEventListener("keydown", function (e) {
      var pre = getPre();
      if (e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        if (!pre) return;
        refresh(pre, bar, true);
        step(pre, bar, e.shiftKey ? -1 : 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        input.value = "";
        if (pre) refresh(pre, bar, true);
        input.blur();
      }
    });
    bar.addEventListener("keydown", function (e) {
      e.stopPropagation();
    });
    bar.addEventListener("click", function (e) {
      var pre = getPre();
      var t = e.target;
      if (!t || !pre) return;
      if (t.hasAttribute && t.hasAttribute("data-prev")) {
        e.preventDefault();
        step(pre, bar, -1);
      } else if (t.hasAttribute && t.hasAttribute("data-next")) {
        e.preventDefault();
        step(pre, bar, 1);
      } else if (t.hasAttribute && t.hasAttribute("data-close")) {
        e.preventDefault();
        input.value = "";
        refresh(pre, bar, true);
        input.blur();
      }
    });
  }

  function ensureOne() {
    var popup = document.querySelector(SEL_POPUP);
    if (!popup) return;
    var head = popup.querySelector(SEL_HEAD);
    var pre = popup.querySelector(SEL_PRE);
    var bar = head ? head.querySelector("." + CLS_BAR) : null;
    if (!pre) {
      if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
      return;
    }
    if (!head) return;
    if (!bar) {
      bar = buildBar();
      head.appendChild(bar);
      wire(bar, function () {
        var p = document.querySelector(SEL_POPUP);
        return p ? p.querySelector(SEL_PRE) : null;
      });
    }
    // React 重写 <pre> 的 innerHTML（语法高亮）会把我们插的 <mark> 冲掉，
    // 这里按「实际 mark 数 ≠ 上次统计」自愈，强制重算一次。
    var st = bar.__state;
    var wiped = st.total > 0 && pre.querySelectorAll("mark." + CLS_HIT).length !== st.total;
    refresh(pre, bar, wiped);
  }

  var ticking = false;
  function schedule() {
    if (ticking) return;
    ticking = true;
    var run = function () {
      ticking = false;
      try {
        ensureOne();
      } catch (_) {}
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  var timer = null;
  function start() {
    if (timer) return;
    timer = setInterval(function () {
      try {
        ensureOne();
      } catch (_) {}
    }, 350);
    schedule();
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  return { start: start, stop: stop, refresh: schedule };
})();
if (__dwbFindCtl) __dwbFindCtl.start();
/* ==== end local patch: find-bar & select-theme (v5) ==== */

/* ==== local patch: select-to-chat & ctrl-f (v8) ==== */
/*
 * 1) 在预览 <pre> 里选中若干行后,在第一选中行上方浮出「加入对话」按钮
 *    点击把 "@/路径 Lx-y"(相对路径按 refStyle)整段写进聊天框。
 * 2) 选中文本后 Ctrl/Cmd+F 直接把选中内容填进已存在的「文件中查找」条。
 * 纯 DOM,不改 React 状态;路径与 insert 能力由 <pre> 的 ref 回调挂到节点上。
 */
var __dwbSelCtl = (function () {
  if (typeof document === "undefined") return null;
  var STYLE_ID = "__dwb-selbtn-style";
  var SEL_PRE = '[class*="dwb-preview-pre"]';
  var bar = null; // 按钮元素
  var cur = null; // { node, ref, insert, text }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent =
      ".__dwb-selbtn{position:fixed;z-index:2147483400;display:inline-flex;align-items:center;gap:6px;" +
      "padding:4px 10px;border-radius:7px;border:1px solid var(--dsw-alias-state-business-primary,#4f7cff);" +
      "background:var(--dsw-alias-bg-elevated,#22262f);color:var(--dsw-alias-label-primary,#e8e8e8);" +
      "font:12px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.5);" +
      "cursor:pointer;user-select:none;white-space:nowrap}" +
      ".__dwb-selbtn:hover{background:var(--dsw-alias-bg-interactive,#2c3240)}" +
      ".__dwb-selbtn .k{color:var(--dsw-alias-label-caption,#9aa4b8);font-size:11px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function preOfRange(range) {
    if (!range) return null;
    var pre = document.querySelector(SEL_PRE);
    if (!pre) return null;
    if (!pre.contains(range.startContainer) || !pre.contains(range.endContainer)) return null;
    return pre;
  }

  function rowIndex(pre, node) {
    if (!pre || !node) return -1;
    var el = node.nodeType === 1 ? node : node.parentElement;
    while (el && el !== pre) {
      if (el.classList && el.classList.contains("_dwb-ln")) {
        var r = Number(el.getAttribute("data-row"));
        return isFinite(r) && r > 0 ? r - 1 : -1;
      }
      el = el.parentElement;
    }
    return -1;
  }

  function lineRange(pre, range) {
    var body = range.toString();
    if (!body.trim()) return null;
    var offset = pre.__dwbOffset || 0;
    var a = rowIndex(pre, range.startContainer);
    var b = rowIndex(pre, range.endContainer);
    var from;
    var to;
    if (a >= 0) {
      if (b < 0) b = a;
      if (a > b) {
        var t = a;
        a = b;
        b = t;
      }
      from = offset + a + 1;
      to = offset + b + 1;
    } else {
      var head = document.createRange();
      head.selectNodeContents(pre);
      head.setEnd(range.startContainer, range.startOffset);
      from = head.toString().split(String.fromCharCode(10)).length + offset;
      to = from + body.replace(/\n+$/, "").split(String.fromCharCode(10)).length - 1;
      if (to < from) to = from;
    }
    return { from: from, to: to, tag: from === to ? "L" + from : "L" + from + "-" + to };
  }

  function hide() {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
    cur = null;
  }

  function onClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!cur) return hide();
    var c = cur;
    hide();
    try {
      var sel = window.getSelection();
      if (sel) sel.removeAllRanges();
    } catch (_) {}
    c.insert(c.ref + " " + c.text);
  }

  function show(pre, range, lr) {
    ensureStyle();
    hide();
    var rects = range.getClientRects();
    var r = rects && rects.length ? rects[0] : pre.getBoundingClientRect();
    if (!(r && r.width + r.height > 0)) return;
    var el = document.createElement("button");
    el.type = "button";
    el.className = "__dwb-selbtn";
    el.title = "把这段引用加入对话";
    var label = document.createElement("span");
    label.textContent = "＋ 加入对话";
    var k = document.createElement("span");
    k.className = "k";
    k.textContent = lr.tag;
    el.appendChild(label);
    el.appendChild(k);
    el.addEventListener("mousedown", function (e) {
      e.preventDefault();
      e.stopPropagation();
    });
    el.addEventListener("click", onClick);
    document.body.appendChild(el);
    var top = r.top - (el.offsetHeight || 26) - 6;
    if (top < 6) top = r.bottom + 6;
    var left = Math.max(6, Math.min(r.left, window.innerWidth - (el.offsetWidth || 150) - 8));
    el.style.top = Math.round(top) + "px";
    el.style.left = Math.round(left) + "px";
    bar = el;
    cur = {
      node: pre,
      ref: pre.__dwbRef || "",
      insert: pre.__dwbInsert || function () {},
      text: lr.tag
    };
    if (!cur.ref) hide();
  }

  function onUp(e) {
    if (bar && (e.target === bar || bar.contains(e.target))) return;
    setTimeout(function () {
      try {
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) return hide();
        var range = sel.getRangeAt(0);
        var pre = preOfRange(range);
        if (!pre || !pre.__dwbInsert) return hide();
        var lr = lineRange(pre, range);
        if (!lr) return hide();
        show(pre, range, lr);
      } catch (_) {
        hide();
      }
    }, 0);
  }

  function onKey(e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (!(e.key === "f" || e.key === "F")) return;
    try {
      var sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      var pre = preOfRange(sel.getRangeAt(0));
      if (!pre) return;
      var first = sel
        .toString()
        .split("\n")
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean)[0];
      if (!first) return;
      var fbar = document.querySelector(".__dwb-find");
      if (!fbar) return;
      var input = fbar.querySelector(".__dwb-find-input");
      if (!input) return;
      e.preventDefault();
      e.stopPropagation();
      input.value = first;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
      if (typeof input.select === "function") input.select();
    } catch (_) {}
  }

  document.addEventListener("mouseup", onUp, true);
  document.addEventListener("keydown", onKey, true);
  document.addEventListener(
    "scroll",
    function (e) {
      if (bar && e.target && e.target.nodeType === 1 && e.target.contains && e.target.contains(bar.__pre)) hide();
      else if (bar) hide();
    },
    true
  );
  window.addEventListener("resize", hide);

  return { hide: hide, show: show };
})();
globalThis.__dwbBindPre = function (node, ref, insert) {
  if (!node) return;
  node.__dwbRef = ref;
  node.__dwbInsert = insert;
  if (typeof globalThis.__dwbPaintLines === "function") globalThis.__dwbPaintLines(node);
  setTimeout(function () {
    if (typeof globalThis.__dwbPaintLines === "function") globalThis.__dwbPaintLines(node);
  }, 0);
};

/* ==== local patch: line numbers (v9) ==== */
var __dwbLineNo = (function () {
  var inPaint = false;

  function makeGutter(n) {
    var g = document.createElement("span");
    g.className = "dwb-ln-no";
    g.textContent = String(n);
    g.setAttribute("data-line", String(n));
    g.setAttribute("aria-hidden", "true");
    return g;
  }

  function paint(pre) {
    if (!pre || inPaint) return;
    var offset = pre.__dwbOffset || 0;
    var html = pre.__dwbRaw;
    // React 重写过 innerHTML 之后,内容可能不是我们拆过的行结构
    var firstLine = pre.firstElementChild;
    var okRows =
      firstLine &&
      firstLine.classList &&
      firstLine.classList.contains("_dwb-ln") &&
      pre.childElementCount === (pre.__dwbRowCount || 0);
    if (okRows && !html) return;
    inPaint = true;
    try {
      var rows = pre.querySelectorAll("._dwb-ln");
      var count = rows.length;
      // 已经有行结构时只更新行号(应对 offset 变化)
      if (count > 0) {
        for (var i = 0; i < count; i++) {
          var no = rows[i].firstElementChild;
          if (no && no.classList.contains("dwb-ln-no")) no.textContent = String(offset + i + 1);
          else rows[i].insertBefore(makeGutter(offset + i + 1), rows[i].firstChild);
          if (no) no.setAttribute("data-line", String(offset + i + 1));
        }
        pre.__dwbRowCount = count;
        pre.setAttribute("data-dwb-lines", "");
        return;
      }
      var raw = pre.innerHTML || "";
      var parts = raw.split(String.fromCharCode(10));
      var frag = document.createDocumentFragment();
      for (var j = 0; j < parts.length; j++) {
        var row = document.createElement("div");
        row.className = "_dwb-ln";
        row.setAttribute("data-row", String(j + 1));
        var src = document.createElement("span");
        src.className = "dwb-ln-src";
        src.innerHTML = parts[j] === "" ? " " : parts[j];
        row.appendChild(makeGutter(offset + j + 1));
        row.appendChild(src);
        frag.appendChild(row);
      }
      pre.innerHTML = "";
      pre.appendChild(frag);
      inPaint = false;
      // innerHTML 已被替换,重新统计一遍(递归一次,避免死循环)
      var total = pre.querySelectorAll("._dwb-ln").length;
      pre.__dwbRowCount = total;
      pre.setAttribute("data-dwb-lines", "");
      return;
    } catch (_) {
    } finally {
      inPaint = false;
    }
  }

  function observe() {
    if (typeof MutationObserver !== "function") return;
    var obs = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var t = records[i].target;
        if (!t || t.nodeType !== 1) continue;
        var pre = t.closest ? t.closest("[class*=dwb-preview-pre]") : null;
        if (pre) paint(pre);
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function start() {
    document.addEventListener("dblclick", function (e) {
      var no = e.target && e.target.closest ? e.target.closest(".dwb-ln-no") : null;
      if (!no) return;
      var pre = no.closest("[class*=dwb-preview-pre]");
      if (!pre || !pre.__dwbRef) return;
      var n = Number(no.getAttribute("data-line"));
      if (!n) return;
      var text = pre.__dwbRef + " L" + n;
      try {
        if (typeof pre.__dwbInsert === "function") pre.__dwbInsert(text);
      } catch (_) {}
    }, true);
    observe();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  return { paint: paint, start: start };
})();
globalThis.__dwbPaintLines = function (node) {
  if (__dwbLineNo) __dwbLineNo.paint(node);
};
/* ==== end local patch: line numbers (v9) ==== */
/* ==== end local patch: select-to-chat & ctrl-f (v8) ==== */
		let tr = (k, vars) => {
			let s = DICTS.zh[k] ?? k;
			if (vars) for (const key in vars) s = s.split(`{${key}}`).join(String(vars[key]));
			return s;
		};
		const inject = ["slots", "locale"];
		/**
		* 渲染错误边界:任一面板组件渲染抛错时只摘掉自己(返回 null),
		* 避免 React 向上解绑导致整个 DSH 会话界面连坐卸载。
		*/
		var SafeBoundary = class extends react.Component {
			state = { failed: false };
			static getDerivedStateFromError() {
				return { failed: true };
			}
			componentDidCatch(error) {
				console.error("[dsh-workbench-panel] render error caught:", error);
			}
			render() {
				return this.state.failed ? null : this.props.children;
			}
		};
		function apply(ctx) {
			try {
				applyImpl(ctx);
			} catch (err) {
				console.error("[dsh-workbench-panel] apply failed (plugin degraded, DSH unaffected):", err);
			}
		}
		function applyImpl(ctx) {
			const slots = ctx.get("slots");
			if (slots === void 0) return;
			root.ctx = ctx;
			for (const name of ["workspaces", "uiWorkspace"]) try {
				ctx.inject([name], () => {
					console.info("[dsh-workbench-panel] service", name, "ready, ctx.get =", svc(name) !== null);
					return () => {};
				});
			} catch (err) {
				console.info("[dsh-workbench-panel] service", name, "inject failed", String(err?.message ?? err));
			}
			const locale = ctx.get("locale");
			if (locale !== void 0) try {
				ctx.effect(() => {
					const d1 = locale.register(NS, "zh", DICTS.zh);
					const d2 = locale.register(NS, "en", DICTS.en);
					return () => {
						d1();
						d2();
					};
				});
				const t = locale.bind(NS);
				tr = (k, vars) => {
					let s = t(k);
					if (typeof s !== "string" || s === k) s = DICTS.zh[k] ?? k;
					if (vars) for (const key in vars) s = s.split(`{${key}}`).join(String(vars[key]));
					return s;
				};
			} catch (err) {
				console.warn("locale init failed, fallback zh", String(err));
			}
			try {
				ctx.inject(["configForms"], (scope) => {
					const forms = scope.configForms;
					if (forms === void 0 || typeof forms.get !== "function") return;
					const mirror = forms.describe();
					let bound = null;
					let boundNs = null;
					let offForm = null;
					const adopt = () => {
						if (bound !== null) adoptCfg(bound.getSnapshot().value);
					};
					const onChange = () => {
						if (flushPendingCfg()) return;
						adopt();
					};
					const bind = (ns) => {
						if (bound !== null && boundNs === ns) return;
						offForm?.();
						bound = forms.get(ns);
						boundNs = ns;
						settingsForm = bound;
						offForm = bound.subscribe(onChange);
						console.info("[dsh-workbench-panel] settings persisted via configForms ns =", ns);
						onChange();
					};
					const sync = () => {
						if (bound !== null && bound.getSnapshot().status === "ready") return;
						const rows = mirror.getSnapshot().view?.namespaces;
						if (rows === void 0) return;
						const byFields = rows.find((r) => r.schema?.dict !== void 0 && ("hideNoise" in r.schema.dict || "peekLines" in r.schema.dict));
						if (byFields !== void 0) {
							bind(byFields.ns);
							return;
						}
						const byId = rows.find((r) => SETTINGS_NS_CANDIDATES.includes(r.ns));
						if (byId !== void 0) bind(byId.ns);
					};
					bind(SETTINGS_NS);
					const offMirror = mirror.subscribe(sync);
					mirror.ensure?.();
					sync();
					return () => {
						offMirror();
						offForm?.();
						offForm = null;
						if (settingsForm === bound) settingsForm = null;
						bound = null;
						boundNs = null;
					};
				});
			} catch {}
			try {
				ctx.inject(["uiSession", "sessions"], (scope) => {
					const s = scope;
					const sessions = s.sessions;
					const current = s.uiSession?.adapter?.current;
					if (sessions === void 0) return;
					const currentId = () => current?.getSnapshot?.()?.key;
					sessionsList = sessions.list;
					readCurrentSessionId = currentId;
					const update = () => {
						const snap = sessions.list.getSnapshot();
						const id = currentId();
						const cwd = (id !== void 0 && snap.byId ? snap.byId[id] : void 0)?.cwd ?? null;
						const changed = cwd !== activeCwd;
						setActiveCwd(cwd);
						if (activeWorkspaceRoot === null) {
							sessionsCwdRoot = cwd;
							if (cwd !== null && changed) console.info("[dsh-workbench-panel] auto-discovered workspace root from session:", cwd);
						}
					};
					update();
					const disposeList = sessions.list.subscribe(update);
					const disposeCurrent = current?.subscribe(update);
					return () => {
						disposeList();
						if (disposeCurrent !== void 0) disposeCurrent();
					};
				});
			} catch {}
			try {
				ctx.inject(["sidebarRight"], (scope) => {
					const svc = scope.sidebarRight;
					if (svc === void 0) return;
					sidebarRightSvc = svc;
					return () => {
						if (sidebarRightSvc === svc) sidebarRightSvc = null;
					};
				});
			} catch {}
			try {
				ctx.inject(["sessions", "conversation"], (scope) => {
					const s = scope;
					const sessions = s.sessions;
					const conversation = s.conversation;
					if (sessions === void 0 || conversation === void 0) return;
					const update = () => {
						const currentId = readCurrentSessionId?.();
						if (!currentId) return;
						try {
							const actx = sessions.scope(currentId);
							if (actx === void 0) return;
							const setDraft = conversation.input.for(actx)?.setDraft;
							if (typeof setDraft === "function") {
								if (bridge === null) {
									setBridge({ insert(text) {
										const draft = document.querySelector("[data-composer-card] textarea")?.value ?? "";
										const sep = draft === "" || draft.endsWith("\n") ? "" : "\n";
										setDraft(draft + sep + text);
									} });
									console.info("[dsh-workbench-panel] bridge set via conversation.input fallback");
								}
							}
						} catch {}
					};
					update();
					return sessions.list.subscribe(update);
				});
			} catch {}
			ctx.inject(["inputTriggers"], (scope) => {
				const triggers = scope.inputTriggers;
				if (triggers === void 0) return;
				console.info("[dsh-workbench-panel] registering @ trigger source");
				return triggers.registerSource({
					trigger: "@",
					name: "workspace-files",
					order: 10,
					async candidates(session, req) {
						let root = getEffectiveRoot();
						if (!root && session.sessionId) {
							const cwd = sessionsList?.getSnapshot()?.byId?.[session.sessionId]?.cwd;
							if (cwd) {
								setActiveCwd(cwd);
								if (activeWorkspaceRoot === null) sessionsCwdRoot = cwd;
								root = cwd;
								console.info("[dsh-workbench-panel] @ candidates: root from session cwd:", cwd);
							}
						}
						if (!root) {
							console.debug("[dsh-workbench-panel] @ candidates: no workspace root available");
							return [];
						}
						const files = await fetchAllFiles(root);
						const q = req.query.toLowerCase();
						const list = q !== "" ? files.filter((f) => f.name.toLowerCase().includes(q) || f.rel.toLowerCase().includes(q)) : files;
						console.debug(`[dsh-workbench-panel] @ candidates: ${list.length} files from ${root}`);
						return list.slice(0, 50).map((f) => ({
							name: f.name,
							description: f.type === "directory" ? `${f.rel}/` : f.rel
						}));
					},
					onPick(pick) {
						const desc = pick.candidate.description ?? pick.candidate.name;
						const isDir = desc.endsWith("/");
						const rel = isDir ? desc.slice(0, -1) : desc;
						const absPath = fileCache.find((f) => f.rel === rel)?.path ?? rel;
						const root = getEffectiveRoot();
						const p = cfg.refStyle === "relative" && root !== null && root === activeCwd ? rel : absPath;
						console.debug("[dsh-workbench-panel] @ onPick:", isDir ? `@${p}/` : `@${p}`);
						return { text: isDir ? `@${p}/` : `@${p}` };
					},
					lexicon(_session) {
						const root = getEffectiveRoot();
						if (!root || fileCache.length === 0 || fileCacheRoot !== root) return void 0;
						const paths = [];
						for (const f of fileCache) {
							paths.push(f.type === "directory" ? `${f.rel}/` : f.rel);
							if (paths.length >= 500) break;
						}
						return paths;
					}
				});
			});
			slots.inject("conversation.session.header.utilities", () => slots.register({
				name: "conversation.session.header.utilities",
				id: "workspace-explorer-drawer",
				order: 20,
				label: () => tr("drawer.tip")
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeaderAction, {}) })));
			slots.inject("sidebar.footer.action", () => slots.register({
				name: "sidebar.footer.action",
				id: "dsh-workbench-panel"
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FooterFileAction, {}) })));
			slots.inject("shell.overlay", () => slots.register({
				name: "shell.overlay",
				id: "workspace-explorer-panel"
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DrawerRoot, { ...props }) }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LandingFab, {}) })
			] })));
			slots.inject("conversation.input.dock", () => slots.register({
				name: "conversation.input.dock",
				id: "workspace-explorer-bridge"
			}, (props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DockBridge, { ...props }) })));
			slots.inject("settings.section", () => slots.register({
				name: "settings.section",
				id: "dsh-workbench-panel",
				order: 30,
				label: () => tr("settings.nav")
			}, () => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SafeBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: C("dwb-setpage"),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsView, {})
			}) })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
