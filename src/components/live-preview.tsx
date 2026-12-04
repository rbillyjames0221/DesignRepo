"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowUpRight, Check, Clipboard, Code2, Copy, Laptop,
  Monitor, Moon, RotateCcw, Smartphone, Sun
} from "lucide-react";
import type { CatalogItem, CodeLanguage } from "@/lib/catalog";

type Device = "mobile" | "tablet" | "desktop";
const devices: Record<Device, number> = { mobile: 390, tablet: 768, desktop: 1200 };
const formats: CodeLanguage[] = ["React TSX", "React JSX", "HTML + CSS", "Vue", "Svelte"];

const demoScript = [
  "(function () {",
  "var status = document.getElementById('demo-status');",
  "var timer = null;",
  "function message(value) { if (!status) return; status.textContent = value; status.classList.add('show');",
  "clearTimeout(timer); timer = setTimeout(function() { status.classList.remove('show'); }, 2500); }",
  "document.addEventListener('submit', function(event) {",
  "event.preventDefault(); var form = event.target;",
  "if (form && form.checkValidity && !form.checkValidity()) { form.reportValidity(); return; }",
  "message('Demo only: nothing was submitted.');",
  "});",
  "document.addEventListener('click', function(event) {",
  "var target = event.target; if (!target || !target.closest) return;",
  "var link = target.closest('a');",
  "if (link) { event.preventDefault();",
  "var nav = link.closest('nav'); if (nav) { nav.querySelectorAll('a[aria-current]').forEach(function(a) { a.removeAttribute('aria-current'); }); link.setAttribute('aria-current','page'); }",
  "message('Navigation sample — connect your application route.'); return; }",
  "var btn = target.closest('button'); if (!btn || btn.disabled) return;",
  "if (btn.hasAttribute('aria-pressed')) { btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true')); message('Selection updated in this preview.'); return; }",
  "message('Interactive demo — connect your own action.');",
  "});",
  "var stage = document.getElementById('preview-root');",
  "if (stage && stage.classList.contains('template-stage')) {",
  "  var sendHeight = function () { parent.postMessage({ type: 'designrepo:preview-height', height: Math.ceil(stage.getBoundingClientRect().height) + 26 }, '*'); };",
  "  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sendHeight).observe(stage);",
  "  window.addEventListener('load', sendHeight);",
  "  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sendHeight);",
  "  sendHeight();",
  "}",
  "})();"
].join("\n");

function docFor(item: CatalogItem, theme: "light" | "dark"): string {
  const markup = item.markup.replace(/<\/script/gi, "<\\/script");
  const css = item.css.replace(/<\/style/gi, "<\\/style");
  const bodyBg = theme === "dark" ? "#12131e" : "#f7f6fb";
  const stage = item.kind === "Template" ? "template-stage" : "component-stage";
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/>" +
    "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"/>" +
    "<style>*{box-sizing:border-box}html,body{padding:0;margin:0;min-height:100%;font-family:system-ui,sans-serif}" +
    "body{background:" + bodyBg + ";color:#28253f;min-height:100dvh}" +
    "#preview-root{width:100%;max-width:1220px;margin:0 auto;padding:24px;container-type:inline-size}" +
    "#preview-root.component-stage{min-height:calc(100dvh - 48px);display:grid;place-items:center}" +
    "#preview-root > *{max-width:100%}" +
    "#demo-status{position:fixed;left:50%;bottom:20px;transform:translate(-50%,12px);opacity:0;" +
    "pointer-events:none;background:#221b39;color:#fff;padding:12px 16px;border-radius:10px;" +
    "font:600 12px system-ui;box-shadow:0 12px 30px #0003;transition:transform .15s,opacity .15s;z-index:10;max-width:90vw}" +
    "#demo-status.show{opacity:1;transform:translate(-50%,0)}" +
    "@media(max-width:430px){#preview-root{padding:12px}}" +
    "@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}" +
    "</style><style>" + css + "</style></head><body><main id=\"preview-root\" class=\"" + stage + "\">" +
    markup + "</main><div id=\"demo-status\" role=\"status\" aria-live=\"polite\"></div>" +
    "<script>" + demoScript.replace(/<\/script/gi, "<\\/script") + "</script></body></html>";
}

export function LivePreview({ item }: { item: CatalogItem }) {
  const [device, setDevice] = React.useState<Device>("desktop");
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const [language, setLanguage] = React.useState<CodeLanguage>("React TSX");
  const [refresh, setRefresh] = React.useState(0);
  const [frameHeight, setFrameHeight] = React.useState(630);
  const frameRef = React.useRef<HTMLIFrameElement>(null);
  React.useEffect(() => {
    if (window.innerWidth <= 700) setDevice("mobile");
    else if (window.innerWidth <= 1024) setDevice("tablet");
  }, []);
  React.useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (!event.data || event.data.type !== "designrepo:preview-height") return;
      const height = Number(event.data.height);
      if (Number.isFinite(height)) setFrameHeight(Math.min(2600, Math.max(630, height)));
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  const [toast, setToast] = React.useState("");
  const iframeDoc = React.useMemo(() => docFor(item, theme), [item, theme]);
  const copy = async (source: string, message: string) => {
    try {
      await navigator.clipboard.writeText(source);
      setToast(message);
    } catch {
      setToast("Clipboard unavailable: select and copy the code manually.");
    }
    window.setTimeout(() => setToast(""), 2800);
  };

  return (
    <main className="live-page">
      <header className="live-topbar">
        <Link href={"/components/" + item.id} className="live-back"><ArrowLeft size={17}/> <span>Back to component</span></Link>
        <div className="live-brand"><span className="live-brand-icon">◈</span> design<span>repo</span><em> / live preview</em></div>
        <Link href={"/components/" + item.id} className="live-source-link"><Code2 size={16}/> <span>Source & guidelines</span> <ArrowUpRight size={14}/></Link>
      </header>
      <section className="live-heading">
        <div><span className="live-eyebrow">{item.segment || item.category} / {item.kind}</span><h1>{item.title}</h1><p>{item.description}</p></div>
        <div className="live-actions">
          <button type="button" onClick={() => copy(item.snippets[language], language + " copied")}><Copy size={16}/> Copy {language}</button>
        </div>
      </section>
      <div className="live-toolbar" aria-label="Preview options">
        <div className="live-view-toggle" role="group" aria-label="Editor mode">
          <button className={tab === "preview" ? "active" : ""} type="button" aria-pressed={tab === "preview"} onClick={() => setTab("preview")}><Monitor size={16}/> Preview</button>
          <button className={tab === "code" ? "active" : ""} type="button" aria-pressed={tab === "code"} onClick={() => setTab("code")}><Code2 size={16}/> Code</button>
        </div>
        <div className="live-toolbar-right">
          {tab === "preview" && <>
            <div className="live-device-toggle" role="group" aria-label="Preview device">
              <button type="button" onClick={() => setDevice("mobile")} className={device === "mobile" ? "active" : ""} aria-pressed={device === "mobile"} title="Mobile 390px" aria-label="Mobile 390px"><Smartphone size={17}/><span>390</span></button>
              <button type="button" onClick={() => setDevice("tablet")} className={device === "tablet" ? "active" : ""} aria-pressed={device === "tablet"} title="Tablet 768px" aria-label="Tablet 768px"><Laptop size={17}/><span>768</span></button>
              <button type="button" onClick={() => setDevice("desktop")} className={device === "desktop" ? "active" : ""} aria-pressed={device === "desktop"} title="Desktop 1200px" aria-label="Desktop 1200px"><Monitor size={17}/><span>1200</span></button>
            </div>
            <button type="button" className="live-icon" title="Change canvas theme" aria-label="Toggle preview canvas theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button type="button" className="live-icon" title="Reset demo" aria-label="Reset interactive demo" onClick={() => setRefresh((value) => value + 1)}><RotateCcw size={17}/></button>
          </>}
        </div>
      </div>
      {tab === "preview" ?
        <div className="live-canvas">
          <div className="live-screen" style={{ width: "min(100%, " + devices[device] + "px)" }}>
            <div className="live-screen-chrome"><span><i/><i/><i/></span><strong>{devices[device]}px · {device}</strong><span>◈</span></div>
            <iframe
              ref={frameRef}
              style={{ height: item.kind === "Template" ? frameHeight : 630 }}
              key={item.id + "-" + refresh}
              srcDoc={iframeDoc}
              title={"Live " + item.title + " preview"}
              sandbox="allow-scripts"
              loading="eager"
              className="live-frame"
            />
          </div>
        </div>
      : <div className="live-code-area">
          <div className="live-code-toolbar">
            <label htmlFor="live-language">Language</label>
            <select id="live-language" value={language} onChange={(event) => setLanguage(event.target.value as CodeLanguage)}>{formats.map((format) => <option key={format} value={format}>{format}</option>)}</select>
            <button type="button" onClick={() => copy(item.snippets[language], language + " copied")}><Clipboard size={15}/> Copy code</button>
          </div>
          <pre tabIndex={0}><code>{item.snippets[language]}</code></pre>
        </div>}
      <div className="live-advice">
        <div><strong>✦ When to use</strong><p>{item.ux?.use || "Use when this pattern supports the task and visual hierarchy."}</p></div>
        <div><strong>✓ Accessibility</strong><p>{item.ux?.accessibility || "Use semantic labels and focus states."}</p></div>
        <div><strong>⚑ What to avoid</strong><p>{item.ux?.avoid || "Avoid decoration that obscures primary actions."}</p></div>
      </div>
      <p className="live-disclaimer">This is a real browser-rendered HTML/CSS preview. Buttons and forms show demonstration feedback; no real data, payments or messages are sent. Source snippets are editable starting points, not production integrations.</p>
      <div className={"live-toast" + (toast ? " show" : "")} role="status"><Check size={16}/> {toast}</div>
    </main>
  );
}
