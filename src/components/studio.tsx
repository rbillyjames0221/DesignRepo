"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Accessibility, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight,
  CircleHelp, Code2, Command, Copy, ExternalLink, Github, Grid2X2, Heart,
  House, Layers3, LayoutTemplate, List, Menu, Monitor, Moon, MousePointer2,
  Palette, Play, Search, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles,
  Sun, Terminal, WandSparkles, X, Zap, Maximize2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { catalog, categories, hacks, integrations, principles, resources, type CatalogItem, type CodeLanguage, type Integration, type ItemKind, templateSegments } from "@/lib/catalog";

type NavItem = { href: string; text: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }> };
const navigation: { group: string; links: NavItem[] }[] = [
  { group: "EXPLORE", links: [
    { href: "/", text: "Overview", icon: House },
    { href: "/components", text: "Components", icon: Grid2X2 },
    { href: "/patterns", text: "UI patterns", icon: Layers3 },
    { href: "/templates", text: "Templates", icon: LayoutTemplate },
    { href: "/saved", text: "Saved items", icon: Heart }
  ] },
  { group: "LEARN", links: [
    { href: "/principles", text: "UX principles", icon: BookOpen },
    { href: "/foundations", text: "Design foundations", icon: Palette },
    { href: "/motion", text: "Motion & interaction", icon: WandSparkles }
  ] },
  { group: "DEVELOP", links: [
    { href: "/integrations", text: "Code & integrations", icon: Code2 },
    { href: "/resources", text: "Library directory", icon: Sparkles }
  ] }
];
const codeLanguages: CodeLanguage[] = ["React TSX", "React JSX", "HTML + CSS", "Vue", "Svelte"];
const primary = catalog.find((item) => item.id === "button-primary")!;
const gradient = catalog.find((item) => item.id === "button-gradient")!;
const featuredCategories = ["All", "Buttons", "Cards", "Inputs", "Feedback", "Templates"];
const hrefFor = (item: CatalogItem) => "/components/" + item.id;

function MarkdownFreeIcon({ icon: Icon, className }: { icon: NavItem["icon"]; className?: string }) {
  return <Icon size={18} strokeWidth={1.85} className={className} />;
}

function Preview({ item, notify, hero = false }: { item: CatalogItem; notify: (message: string) => void; hero?: boolean }) {
  const onClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const link = target.closest("a");
    if (link) {
      event.preventDefault();
      if (item.id === "tabs-underline") {
        const group = link.closest(".dr-tabs");
        group?.querySelectorAll("a").forEach((anchor) => anchor.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "page");
      } else {
        notify("Navigation preview · " + item.title);
      }
      return;
    }
    const button = target.closest("button");
    if (!button || button.disabled) return;
    if (item.id === "segmented-control") {
      button.parentElement?.querySelectorAll("button").forEach((el) => el.setAttribute("aria-pressed", String(el === button)));
    } else {
      notify(item.title + " · interaction preview");
    }
  };
  const onSubmit = (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault();
    notify("Form validated · demo only, nothing was submitted");
  };
  return (
    <div className={"preview-canvas" + (hero ? " hero-preview" : "")} onClick={onClick} onSubmit={onSubmit}>
      <style>{item.css}</style>
      <div className="preview-content" dangerouslySetInnerHTML={{ __html: item.markup }} />
    </div>
  );
}

function CodePanel({ item, notify }: { item: CatalogItem; notify: (message: string) => void }) {
  const [language, setLanguage] = React.useState<CodeLanguage>("React TSX");
  const code = item.snippets[language];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      notify(language + " source copied");
    } catch {
      notify("Clipboard unavailable. Select the source and copy it manually.");
    }
  };
  return (
    <div className="code-panel">
      <div className="code-panel-top">
        <div className="code-panel-languages" role="group" aria-label="Choose code language">
          {codeLanguages.map((name) => (
            <button key={name} type="button" className={"code-language" + (language === name ? " active" : "")} onClick={() => setLanguage(name)} aria-pressed={language === name}>{name}</button>
          ))}
        </div>
        <button type="button" className="code-copy" onClick={copy} aria-label={"Copy " + language + " source code"}><Copy size={15} /> Copy</button>
      </div>
      <pre className="code-pre" tabIndex={0}><code>{code}</code></pre>
      <div className="code-bottom"><CircleHelp size={14} /> Self-contained visual recipe. Connect event handlers and app state to your product.</div>
    </div>
  );
}

function ComponentCard({ item, saved, onSave, notify, index = 0 }: { item: CatalogItem; saved: boolean; onSave: (id: string) => void; notify: (message: string) => void; index?: number }) {
  return (
    <article className="component-card" data-kind={item.kind} style={{ animationDelay: String(Math.min(index, 8) * 42) + "ms" }}>
      <div className="component-preview-wrap">
        <div className="card-topline"><span className="card-kind">{item.segment || item.category}</span><Link href={"/preview/" + item.id} className="card-preview-link" aria-label={"Open full preview of " + item.title}><Maximize2 size={14}/> Live preview</Link><button type="button" className={"favorite-button" + (saved ? " is-saved" : "")} onClick={() => onSave(item.id)} aria-label={(saved ? "Remove " : "Save ") + item.title} aria-pressed={saved}><Heart size={17} fill={saved ? "currentColor" : "none"} /></button></div>
        <Preview item={item} notify={notify} />
      </div>
      <div className="component-copy">
        <div className="component-title-row"><h3><Link href={hrefFor(item)}>{item.title}</Link></h3>{item.updated && <span className="new-dot" title="Recently added" aria-label="New" />}</div>
        <p>{item.description}</p>
        <div className="component-foot"><span>{item.kind} <span aria-hidden="true">·</span> 5 languages</span><Link href={hrefFor(item)} aria-label={"View " + item.title + " source"} className="card-arrow"><ArrowUpRight size={18} /></Link></div><div className="component-actions"><Link href={"/preview/" + item.id}><Play size={14}/> Open preview</Link><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(item.snippets["React TSX"]); notify("React source copied: " + item.title); } catch { notify("Clipboard permission not available"); } }}><Copy size={14}/> Copy source</button></div>
      </div>
    </article>
  );
}

function PageHeading({ eyebrow, title, description, right }: { eyebrow: string; title: string; description: string; right?: React.ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow"><span className="eyebrow-mark" /> {eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{right}</div>;
}

function EmptyState({ text, reset }: { text: string; reset: () => void }) {
  return <div className="result-empty"><div className="empty-glyph"><Search size={25} /></div><h3>Nothing matches yet.</h3><p>{text}</p><Button onClick={reset} variant="outline">Clear filters <ArrowRight size={16} /></Button></div>;
}

export function Studio() {
  const pathname = usePathname() || "/";
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [sort, setSort] = React.useState<"curated" | "az">("curated");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [pageLimit, setPageLimit] = React.useState(24);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [commandQuery, setCommandQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const noticeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const notify = React.useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 3300);
  }, []);

  React.useEffect(() => {
    const savedTheme = localStorage.getItem("designrepo-theme");
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try {
      const saved = JSON.parse(localStorage.getItem("designrepo-saved") || "[]") as unknown;
      if (Array.isArray(saved)) setFavorites(saved.filter((value): value is string => typeof value === "string"));
    } catch { /* ignore corrupted local preferences */ }
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  React.useEffect(() => { setMobileOpen(false); setSearch(""); setCategory("All"); }, [pathname]);
  React.useEffect(() => { setPageLimit(24); }, [pathname, search, category, sort]);
  React.useEffect(() => () => { if (noticeTimer.current) clearTimeout(noticeTimer.current); }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("designrepo-theme", next);
  };
  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((name) => name !== id) : [...current, id];
      localStorage.setItem("designrepo-saved", JSON.stringify(next));
      return next;
    });
  };
  const visible = React.useMemo(() => {
    const term = search.toLowerCase().trim();
    const kind: ItemKind | undefined = pathname === "/templates" ? "Template" : pathname === "/patterns" ? "Pattern" : undefined;
    const filtered = catalog.filter((item) => {
      if (kind && item.kind !== kind) return false;
      if (pathname === "/saved" && !favorites.includes(item.id)) return false;
      if (category !== "All" && !(pathname === "/templates" ? item.segment === category : item.category === category)) return false;
      return !term || [item.title, item.description, item.category, ...item.tags].join(" ").toLowerCase().includes(term);
    });
    if (sort === "az") return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    if (pathname === "/saved") return filtered;
    // Show fresh full-page templates and new patterns first, rather than hiding
    // the expanded library behind its original 27 starter examples.
    return [...filtered].sort((a, b) => Number(Boolean(b.updated)) - Number(Boolean(a.updated)));
  }, [search, category, sort, pathname, favorites]);
  const filteredCommand = catalog.filter((item) => [item.title, item.category, ...item.tags].join(" ").toLowerCase().includes(commandQuery.toLowerCase())).slice(0, 7);
  const activeNav = pathname.startsWith("/components/") ? "/components" : pathname;

  const renderSidebar = (small = false) => (
    <>
      <div className="sidebar-intro">
        <Link href="/" className="brand" onClick={() => setMobileOpen(false)} aria-label="DesignRepo home"><span className="brand-symbol"><Layers3 size={20} strokeWidth={2.2} /></span><span>design<span className="brand-accent">repo</span><small>THE UI FIELD GUIDE</small></span></Link>
        {small && <button type="button" className="icon-plain" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={20} /></button>}
      </div>
      <nav aria-label="Primary navigation" className="sidebar-nav">
        {navigation.map((group) => (
          <div key={group.group} className="nav-section"><div className="nav-group-label">{group.group}</div>
            {group.links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={"nav-link" + (activeNav === link.href ? " active" : "")} aria-current={activeNav === link.href ? "page" : undefined}>
              <MarkdownFreeIcon icon={link.icon} /><span>{link.text}</span>
              {link.href === "/saved" && favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}
              {link.href === "/components" && <span className="nav-count">{catalog.length}</span>}
            </Link>)}
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom"><div className="sidebar-promo"><div className="promo-icon"><Zap size={17}/></div><strong>Build with confidence.</strong><p>Design details, patterns and practical code all in one place.</p><Link href="/principles">Explore the guide <ArrowRight size={14}/></Link></div><a className="sidebar-github" href="https://github.com/rbillyjames0221/DesignRepo" target="_blank" rel="noopener noreferrer"><Github size={17} /> View source on GitHub <ArrowUpRight size={14}/></a></div>
    </>
  );

  const renderGallery = (heading = true) => {
    const showAll = pathname === "/components" || pathname === "/saved";
    const sections = showAll ? categories : pathname === "/templates" ? templateSegments : ["All", "Patterns"];
    return <section className="catalog-area" aria-labelledby="catalog-heading">
      {heading && <PageHeading eyebrow="THE COLLECTION" title={pathname === "/saved" ? "Your saved collection." : pathname === "/templates" ? "A whole library of templates." : pathname === "/patterns" ? "Patterns that make sense." : "Every component, considered."} description={pathname === "/saved" ? "Your favorites stay right here on this device." : "Explore production-minded UI with real previews and copy-ready code in five frontend languages."} />}
      <div className="filter-toolbar">
        <div className="filter-search"><Search size={17} /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find components, styles, patterns..." aria-label="Filter components" /></div>
        <div className="toolbar-actions">
          <label className="sort-label"><SlidersHorizontal size={15}/><span className="sr-only">Sort components</span><select value={sort} onChange={(event) => setSort(event.target.value as "curated" | "az")} aria-label="Sort components"><option value="curated">Curated order</option><option value="az">Name A–Z</option></select></label>
          <div className="view-switch" role="group" aria-label="Layout"><button type="button" className={view === "grid" ? "selected" : ""} aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><Grid2X2 size={17}/></button><button type="button" className={view === "list" ? "selected" : ""} aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><List size={17}/></button></div>
        </div>
      </div>
      <div className="category-scroll"><div className="category-pills" role="group" aria-label="Filter by category">
        {sections.map((name) => <button key={name} type="button" aria-pressed={category === name} className={"category-pill" + (category === name ? " active" : "")} onClick={() => setCategory(name)}>{name}</button>)}
      </div></div>
      <div className="results-row"><h2 id="catalog-heading">{pathname === "/saved" ? "Bookmarked" : "Browse library"} <span>{visible.length}</span></h2><span>Designed for real-world interfaces</span></div>
      {visible.length ? <><div className={"components-grid" + (view === "list" ? " list-view" : "")}>{visible.slice(0,pageLimit).map((item, index) => <ComponentCard key={item.id} item={item} index={index} notify={notify} saved={favorites.includes(item.id)} onSave={toggleFavorite} />)}</div>{visible.length > pageLimit && <div className="load-more"><p>Showing {Math.min(pageLimit,visible.length)} of {visible.length} designs</p><Button variant="outline" onClick={() => setPageLimit((current) => current + 24)}>Load 24 more <ArrowRight size={16}/></Button></div>}</> : <EmptyState text={pathname === "/saved" && favorites.length === 0 ? "Save components with the heart icon to collect them here." : "Try a different search term or category."} reset={() => { setSearch(""); setCategory("All"); }}/>}
    </section>;
  };

  const renderHome = () => (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-label"><span className="hero-label-pulse"/> A PUBLIC DESIGN LIBRARY <span className="label-mini">v0.1</span></div>
          <h1>Good design is<br/><span>in the details.</span></h1>
          <p>A thoughtfully curated field guide to the components, patterns, principles and code behind interfaces that feel just right.</p>
          <div className="hero-buttons"><Button asChild size="lg"><Link href="/components">Explore components <ArrowRight size={17}/></Link></Button><Button asChild size="lg" variant="outline"><Link href="/principles"><BookOpen size={17}/> Learn design principles</Link></Button></div>
          <div className="hero-library-shortcut"><Link href="/templates">Explore {catalog.filter((item) => item.kind === "Template").length} full-page templates <ArrowUpRight size={15}/></Link></div><div className="hero-trust"><div className="trust-avatars"><span>✳</span><span>◈</span><span>✦</span></div><div><strong>Made for builders.</strong><small>Designers, developers & curious minds</small></div></div>
        </div>
        <div className="hero-art" aria-label="A preview of DesignRepo components">
          <div className="hero-art-grid"/>
          <div className="art-orb art-orb-one"/><div className="art-orb art-orb-two"/>
          <div className="hero-window">
            <div className="hero-window-bar"><div className="window-dots"><i/><i/><i/></div><span>component-playground.tsx</span><Code2 size={15}/></div>
            <div className="hero-window-body"><div className="window-caption"><span className="window-caption-icon">✦</span> Button playground <Badge className="window-beta">Interactive</Badge></div><div className="window-subtitle">A small detail makes a big difference.</div><div className="window-preview"><Preview hero item={primary} notify={notify}/><Preview hero item={gradient} notify={notify}/></div><div className="art-divider"/><div className="window-controls"><span className="control-dot active"/><span className="control-dot"/><span className="control-dot"/><span>radius: 12px</span></div></div>
          </div>
          <div className="floating-note note-left"><span className="note-mini-icon"><MousePointer2 size={16}/></span><span><strong>Pixel perfect</strong><small>By design</small></span></div>
          <div className="floating-note note-right"><span className="note-mini-icon green"><Check size={17}/></span><span><strong>Ready to copy</strong><small>5 frontend languages</small></span></div>
        </div>
      </section>
      <div className="metrics-strip">
        <div><strong>{catalog.length}<span>+</span></strong><span>Curated patterns</span></div>
        <div><strong>10</strong><span>Design hacks</span></div>
        <div><strong>20</strong><span>UX & motion principles</span></div>
        <div><strong>5</strong><span>Code formats</span></div>
      </div>
      <section className="section-block">
        <div className="section-title"><div><div className="eyebrow"><span className="eyebrow-mark"/> START EXPLORING</div><h2>Everything you need.<br/><span>Nothing you don’t.</span></h2><p>Start with the building blocks. Stay for the tiny details.</p></div><Link className="text-link" href="/components">View all components <ArrowUpRight size={17}/></Link></div>
        <div className="feature-tiles">
          <Link href="/components" className="feature-tile"><span className="feature-tile-icon lavender"><Grid2X2 size={21}/></span><span className="feature-tile-meta">01 / BUILD</span><h3>UI Components</h3><p>Buttons, cards, inputs and more. Real code. Ready to customize.</p><span className="feature-arrow"><ArrowUpRight size={19}/></span></Link>
          <Link href="/principles" className="feature-tile"><span className="feature-tile-icon peach"><BookOpen size={21}/></span><span className="feature-tile-meta">02 / LEARN</span><h3>UX Principles</h3><p>Practical design thinking, micro-interactions and visual polish.</p><span className="feature-arrow"><ArrowUpRight size={19}/></span></Link>
          <Link href="/integrations" className="feature-tile"><span className="feature-tile-icon mint"><Terminal size={21}/></span><span className="feature-tile-meta">03 / SHIP</span><h3>Multi-language code</h3><p>Frontend recipes, plus Node.js, Rust, Python, Go and APIs.</p><span className="feature-arrow"><ArrowUpRight size={19}/></span></Link>
        </div>
      </section>
      <section className="section-block featured-block">
        <div className="section-title"><div><div className="eyebrow"><span className="eyebrow-mark"/> HAND-PICKED</div><h2>Little things, <span>big impact.</span></h2><p>A taste of the library. Open any design for a real mobile, tablet or desktop preview, and copy its code.</p></div><Link className="text-link" href="/components">Browse the library <ArrowUpRight size={17}/></Link></div>
        <div className="components-grid">{[catalog[0], catalog[1], ...catalog.filter((entry) => entry.kind === "Template").slice(-4)].map((item, index) => <ComponentCard key={item.id} index={index} item={item} notify={notify} saved={favorites.includes(item.id)} onSave={toggleFavorite}/>)}</div>
      </section>
      <section className="bottom-cta"><div><div className="eyebrow">A BETTER WAY TO BUILD</div><h2>Less guesswork.<br/>More great interfaces.</h2><p>From inspiration to implementation, keep your best ideas in one place.</p></div><Button asChild size="lg"><Link href="/resources">Explore design resources <ArrowUpRight size={18}/></Link></Button></section>
    </>
  );

  const renderDetail = (id: string) => {
    const item = catalog.find((entry) => entry.id === id);
    if (!item) return <div className="missing"><h1>Component not found.</h1><p>This example does not exist in the current catalog.</p><Button asChild><Link href="/components">Return to library</Link></Button></div>;
    const related = catalog.filter((entry) => entry.id !== item.id && entry.category === item.category).slice(0, 3);
    return <div className="detail-page">
      <nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><Link href="/components">Components</Link><ChevronRight size={14}/><span>{item.title}</span></nav>
      <div className="detail-title"><div><div className="eyebrow"><span className="eyebrow-mark"/>{item.category.toUpperCase()} / {item.kind.toUpperCase()}</div><h1>{item.title}</h1><p>{item.description}</p></div><button type="button" className={"save-detail" + (favorites.includes(item.id) ? " is-saved" : "")} onClick={() => toggleFavorite(item.id)} aria-pressed={favorites.includes(item.id)}><Heart size={17} fill={favorites.includes(item.id) ? "currentColor" : "none"}/>{favorites.includes(item.id) ? "Saved" : "Save component"}</button></div>
      <div className="detail-content"><div className="detail-primary"><div className="detail-preview-head"><span><Play size={15}/> Live preview</span><Link href={"/preview/" + item.id} className="detail-preview-link"><Maximize2 size={14}/> Open full-screen preview <ArrowUpRight size={14}/></Link></div><div className="detail-preview"><Preview item={item} notify={notify}/></div><div className="detail-preview-foot"><span><span className="status-dot"/> Interactive demo</span><span>Light canvas · Accessible controls</span></div></div><aside className="detail-info"><div className="detail-info-card"><div className="detail-info-eyebrow">COMPONENT DETAILS</div><h3>Thoughtful by default.</h3><p>{item.description} Adjust its semantics, tokens and behavior to match your own application.</p><div className="detail-label">TAGS</div><div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><hr/><div className="detail-check"><ShieldCheck size={17}/><span>Keyboard & focus guidance</span></div><div className="detail-check"><Code2 size={17}/><span>Portable implementation code</span></div><div className="detail-check"><Accessibility size={17}/><span>Designed with accessibility in mind</span></div></div></aside></div>
      <section className="source-section"><div className="section-title compact"><div><div className="eyebrow"><span className="eyebrow-mark"/> TAKE IT WITH YOU</div><h2>Make it your own.</h2><p>Pick a frontend language and copy the source into your project.</p></div></div><CodePanel key={item.id} item={item} notify={notify}/></section>
      <section className="ux-guidance"><div className="eyebrow"><span className="eyebrow-mark"/> DESIGN DECISIONS</div><h2>How to use this pattern well.</h2><div className="ux-guidance-grid"><article><span>01 / WHEN TO USE</span><h3>Pick the right moment</h3><p>{item.ux?.use || "Use this design when it supports an obvious task."}</p></article><article><span>02 / WHY IT WORKS</span><h3>Respect hierarchy</h3><p>{item.ux?.reason || "Keep related actions and information grouped together."}</p></article><article><span>03 / ACCESSIBILITY</span><h3>Include everyone</h3><p>{item.ux?.accessibility || "Use semantic structure, keyboard focus and clear labels."}</p></article><article><span>04 / WHAT TO AVOID</span><h3>Reduce friction</h3><p>{item.ux?.avoid || "Do not overload the interface with unnecessary visual effects."}</p></article></div></section>
      <div className="detail-note"><CircleHelp size={18}/><p><strong>Implementation note:</strong> These are portable, visually equivalent starter snippets. Hook buttons, forms, data and states into your app. For production dialogs, comboboxes and other complex interactions, use tested accessible primitives such as Base UI, Radix or React Aria.</p></div>
      {related.length > 0 && <section className="section-block related"><div className="section-title compact"><div><h2>Keep exploring.</h2></div><Link className="text-link" href="/components">View all <ArrowRight size={16}/></Link></div><div className="components-grid">{related.map((entry) => <ComponentCard key={entry.id} item={entry} notify={notify} saved={favorites.includes(entry.id)} onSave={toggleFavorite}/>)}</div></section>}
    </div>;
  };

  const renderPrinciples = () => (
    <div className="learning-page">
      <PageHeading eyebrow="THE DESIGN PLAYBOOK" title="The details make the difference." description="A practical field guide inspired by 10 visual design techniques and 20 principles of UI, UX and animation. Heuristics, not rigid laws." right={<span className="heading-chip"><BookOpen size={15}/> 30 ideas to apply</span>}/>
      <div className="guide-intro"><span className="guide-icon"><Sparkles size={19}/></span><div><strong>Good design is a system of decisions.</strong><p>Start with clarity and accessibility. Apply polish when it supports meaning, never simply to decorate.</p></div></div>
      <section className="guide-section"><div className="guide-section-heading"><div><div className="eyebrow">01 / THE DETAILS</div><h2>10 niche design hacks</h2><p>Subtle visual craft techniques from the supplied references, explained with implementation advice.</p></div><span className="guide-number">01 — 10</span></div><div className="hack-grid">{hacks.map((hack, index) => <article className="hack-card" key={hack.name}><div className="hack-number">{String(index + 1).padStart(2, "0")}</div><h3>{hack.name}</h3><p>{hack.desc}</p><div className="hack-tip"><Zap size={14}/><span>{hack.tip}</span></div></article>)}</div></section>
      <section className="guide-section"><div className="guide-section-heading"><div><div className="eyebrow">02 / HUMAN BEHAVIOR</div><h2>20 UX & animation principles</h2><p>Understanding attention, rhythm and interaction helps design feel natural.</p></div><span className="guide-number">11 — 30</span></div><div className="principles-list">{principles.map((entry, index) => <details className="principle-item" key={entry.name}><summary><span className="principle-index">{String(index + 1).padStart(2, "0")}</span><strong>{entry.name}</strong><span className="principle-kind">{entry.group}</span><ChevronRight className="principle-chevron" size={17}/></summary><p>{entry.desc}</p></details>)}</div></section>
      <div className="learning-callout"><div className="callout-icon"><Accessibility size={23}/></div><div><h3>Accessibility is not a finishing touch.</h3><p>Apply WCAG 2.2 AA as a design baseline: visible keyboard focus, understandable labels, sufficient contrast, usable targets and reduced-motion alternatives.</p></div><a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">W3C guidelines <ExternalLink size={15}/></a></div>
    </div>
  );

  const renderFoundations = () => (
    <div className="learning-page">
      <PageHeading eyebrow="DESIGN SYSTEM 101" title="Build a solid foundation." description="Shared tokens keep every component consistent. Start with semantic color, readable type, spacing and motion."/>
      <section className="foundation-section"><div className="section-title compact"><div><h2>Color, with intention.</h2><p>Perceptual color relationships using OKLCH-inspired tokens.</p></div></div><div className="color-grid">{[
        { name: "Primary", color: "#635BFF", use: "Primary actions" }, { name: "Ink", color: "#201F36", use: "Headings & body" },
        { name: "Surface", color: "#FFFFFF", use: "Panels & cards" }, { name: "Lilac", color: "#EDEBFF", use: "Subtle accents" },
        { name: "Success", color: "#18875C", use: "Positive states" }, { name: "Danger", color: "#D93854", use: "Destructive actions" }
      ].map((color) => <button key={color.name} type="button" className="swatch-card" onClick={() => { navigator.clipboard.writeText(color.color).then(() => notify(color.color + " copied")).catch(() => notify("Clipboard not available")); }}><span className="swatch" style={{ background: color.color }} /><strong>{color.name}</strong><small>{color.color} <Copy size={12}/></small><span>{color.use}</span></button>)}</div></section>
      <section className="foundation-section"><div className="section-title compact"><div><h2>Typography & rhythm.</h2><p>Deliberate hierarchy beats decorative complexity.</p></div></div><div className="type-sample"><div className="type-display">Great interfaces<br/>feel effortless.<span> Aa</span></div><div className="type-meta"><span>Display / 52–72</span><span>Heading / 28–40</span><span>Body / 14–16</span><span>Microcopy / 12–13</span></div></div></section>
      <section className="foundation-section"><div className="section-title compact"><div><h2>Practical rules.</h2><p>Apply these decisions consistently across components.</p></div></div><div className="rule-grid">{[
        ["Touch targets", "Aim for comfortable 44×44px touch areas; WCAG 2.2 AA also has a 24×24 CSS pixel minimum with exceptions."],
        ["Focus states", "Make keyboard focus visible and not hidden behind sticky UI. Never remove outlines without an equivalent."],
        ["Component radii", "Keep inner and outer corner radii visually concentric when layering cards, dialogs and controls."],
        ["Dark surfaces", "Prefer layered surfaces and translucent boundaries to heavy shadows; verify contrast in both modes."],
        ["Responsive layout", "Use fluid grids, readable max-widths, container-aware composition and dynamic viewport units."],
        ["Motion restraint", "Prefer short opacity/transform transitions. Suppress nonessential motion when users request it."]
      ].map(([name, description], idx) => <article className="rule-card" key={name}><span>{String(idx+1).padStart(2,"0")}</span><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    </div>
  );

  const renderMotion = () => (
    <div className="learning-page">
      <PageHeading eyebrow="INTERACTION STUDIO" title="Movement with meaning." description="Polish should guide attention and confirm actions, not slow the user down. These live examples respect reduced-motion preferences."/>
      <div className="motion-grid">{[
        ["Micro-feedback", "Brief acknowledgement after a user action.", "motion-click"],
        ["Gentle entrance", "Soft appearance without distracting travel.", "motion-entrance"],
        ["Hover lift", "A restrained depth cue for interactive surfaces.", "motion-lift"],
        ["State transition", "A calm indicator for an active state.", "motion-state"]
      ].map(([name, description, className]) => <article className="motion-card" key={name}><div className="motion-stage"><button type="button" className={className} onClick={() => notify(name + " · preview")} aria-label={"Try " + name}>{className === "motion-state" ? <Check size={24}/> : className === "motion-click" ? <MousePointer2 size={24}/> : className === "motion-lift" ? <Layers3 size={24}/> : <Sparkles size={24}/>}</button></div><div className="motion-description"><strong>{name}</strong><p>{description}</p></div></article>)}</div>
      <div className="learning-callout"><div className="callout-icon"><Zap size={22}/></div><div><h3>Frequency of use matters.</h3><p>Animate a rare success moment more than a button pressed hundreds of times daily. Keep repeated interactions immediate and honor prefers-reduced-motion.</p></div><Link href="/principles">Study principles <ArrowRight size={16}/></Link></div>
    </div>
  );

  const renderIntegrations = () => (
    <div className="learning-page">
      <PageHeading eyebrow="DEVELOPER WORKSPACE" title="One library. Many stacks." description="Copy frontend implementations in five formats. Explore practical backend API examples for Node.js, Rust, Python, Go and Next.js." right={<span className="heading-chip"><Terminal size={15}/> 5 backend examples</span>}/>
      <div className="integration-banner"><div><span className="integration-banner-label">DESIGNREPO API</span><h2>Built to be integrated.</h2><p>The website already exposes a read-only JSON catalog, perfect for prototyping a searchable component index.</p><div className="endpoint"><span className="method">GET</span><code>/api/catalog</code><button type="button" aria-label="Copy API endpoint" onClick={() => navigator.clipboard.writeText(window.location.origin + "/api/catalog").then(() => notify("API URL copied")).catch(() => notify("Clipboard unavailable"))}><Copy size={15}/></button></div></div><div className="api-illustration"><span>{ "{ }" }</span><small>JSON response</small></div></div>
      <section className="integration-section"><div className="guide-section-heading"><div><div className="eyebrow">SERVER EXAMPLES</div><h2>Choose your backend.</h2><p>These are independent example endpoints, not required by the frontend.</p></div></div><div className="integration-list">{integrations.map((integration) => <IntegrationCard key={integration.id} integration={integration} notify={notify}/>)}</div></section>
      <section className="integration-section"><div className="guide-section-heading"><div><div className="eyebrow">THE FRONTEND</div><h2>Copy. Adapt. Ship.</h2><p>Each component page includes React TSX/JSX, HTML/CSS, Vue and Svelte starter snippets.</p></div></div><div className="language-pills">{codeLanguages.map((name) => <span key={name}><Code2 size={15}/>{name}</span>)}</div><Button asChild><Link href="/components">Browse code examples <ArrowRight size={16}/></Link></Button></section>
    </div>
  );

  const renderResources = () => (
    <div className="learning-page">
      <PageHeading eyebrow="ECOSYSTEM INDEX" title="Great tools, one directory." description="A curated starting point for exploring mature UI libraries and source-first design systems. Follow the original projects for licenses and current installation details."/>
      <div className="resource-list">{resources.map((res, index) => <a className="resource-card" key={res.name} href={res.url} target="_blank" rel="noopener noreferrer"><span className="resource-icon">{res.name.slice(0,1)}</span><span className="resource-main"><span className="resource-title"><strong>{res.name}</strong><span className="resource-type">{res.type}</span></span><span className="resource-description">{res.description}</span><small>{res.note}</small></span><ArrowUpRight size={19} className="resource-arrow"/><span className="resource-index">{String(index+1).padStart(2,"0")}</span></a>)}</div>
      <div className="learning-callout"><div className="callout-icon"><ShieldCheck size={22}/></div><div><h3>One directory, not one bundled dependency.</h3><p>DesignRepo catalogs original recipes and links to external libraries. It does not redistribute external components wholesale; check third-party licenses before using their code.</p></div></div>
    </div>
  );

  let main: React.ReactNode;
  if (pathname === "/") main = renderHome();
  else if (pathname === "/components" || pathname === "/templates" || pathname === "/patterns" || pathname === "/saved") main = renderGallery();
  else if (pathname.startsWith("/components/")) main = renderDetail(decodeURIComponent(pathname.split("/")[2] || ""));
  else if (pathname === "/principles") main = renderPrinciples();
  else if (pathname === "/foundations") main = renderFoundations();
  else if (pathname === "/motion") main = renderMotion();
  else if (pathname === "/integrations") main = renderIntegrations();
  else if (pathname === "/resources") main = renderResources();
  else main = <div className="missing"><h1>Page not found.</h1><p>That route is not part of the design library.</p><Button asChild><Link href="/">Back to overview</Link></Button></div>;

  return (
    <div className="app-shell">
      <aside className="sidebar">{renderSidebar()}</aside>
      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal><Dialog.Overlay className="modal-overlay"/><Dialog.Content className="mobile-drawer" aria-describedby={undefined}><Dialog.Title className="sr-only">Main navigation</Dialog.Title>{renderSidebar(true)}</Dialog.Content></Dialog.Portal>
      </Dialog.Root>
      <div className="app-workspace">
        <header className="topbar">
          <div className="topbar-left"><button type="button" className="mobile-menu icon-plain" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={21}/></button><span className="topbar-crumb">Workspace</span><ChevronRight size={14} className="topbar-chevron"/><span className="topbar-current">{pathname === "/" ? "Overview" : pathname.startsWith("/components/") ? "Component details" : navigation.flatMap((g) => g.links).find((item) => item.href === pathname)?.text || "DesignRepo"}</span></div>
          <div className="topbar-right"><button type="button" className="topbar-search" onClick={() => { setCommandQuery(""); setCommandOpen(true); }}><Search size={17}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button><span className="top-divider"/><button type="button" className="top-icon" onClick={toggleTheme} aria-label={"Switch to " + (theme === "light" ? "dark" : "light") + " mode"} title="Toggle color theme">{theme === "light" ? <Moon size={19}/> : <Sun size={19}/>}</button><a className="top-icon" href="https://github.com/rbillyjames0221/DesignRepo" target="_blank" rel="noopener noreferrer" aria-label="View DesignRepo on GitHub"><Github size={19}/></a><span className="top-avatar" title="DesignRepo">D</span></div>
        </header>
        <main className="main-content" id="main-content">{main}</main>
        <footer className="footer"><span>© 2026 DesignRepo <span aria-hidden="true">·</span> Crafted with intention.</span><div><Link href="/principles">Design guide</Link><Link href="/resources">Resources</Link><a href="https://github.com/rbillyjames0221/DesignRepo" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13}/></a></div></footer>
      </div>
      <Dialog.Root open={commandOpen} onOpenChange={setCommandOpen}>
        <Dialog.Portal><Dialog.Overlay className="modal-overlay"/><Dialog.Content className="command-dialog" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Search DesignRepo</Dialog.Title><div className="command-field"><Search size={20}/><input type="search" value={commandQuery} autoFocus onChange={(event) => setCommandQuery(event.target.value)} placeholder="Search components, patterns, pages..." aria-label="Search the repository"/><kbd>ESC</kbd></div>
          <div className="command-results"><div className="command-label">COMPONENTS</div>{filteredCommand.length ? filteredCommand.map((item) => <Link key={item.id} href={hrefFor(item)} onClick={() => setCommandOpen(false)}><span className="command-result-icon"><Grid2X2 size={16}/></span><span>{item.title}<small>{item.category}</small></span><ArrowUpRight size={15}/></Link>) : <div className="command-empty">No matching components found.</div>}<div className="command-label">PAGES</div>{navigation.slice(0,2).flatMap((group) => group.links).slice(0,5).map((item) => <Link key={item.href} href={item.href} onClick={() => setCommandOpen(false)}><span className="command-result-icon"><MarkdownFreeIcon icon={item.icon}/></span><span>{item.text}</span><ArrowRight size={15}/></Link>)}</div>
          <div className="command-footer"><span>↑ ↓ to explore <span aria-hidden="true">·</span> Click to open</span><span><Command size={12}/> K to toggle</span></div>
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
      <div className={"toast-message" + (notice ? " visible" : "")} role="status" aria-live="polite"><Check size={17}/><span>{notice}</span></div>
    </div>
  );
}

function IntegrationCard({ integration, notify }: { integration: Integration; notify: (message: string) => void }) {
  const [open, setOpen] = React.useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(integration.code); notify(integration.language + " example copied"); }
    catch { notify("Clipboard unavailable"); }
  };
  return <article className="integration-card"><div className="integration-card-header"><div className="language-icon"><Terminal size={20}/></div><div><strong>{integration.name}</strong><p>{integration.description}</p></div><span className="integration-lang">{integration.language}</span><button type="button" className="integration-expand" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Collapse" : "View code"}<ChevronRight size={17} className={open ? "rotate" : ""}/></button></div>{open && <div className="integration-code"><div className="integration-command"><span>INSTALL / RUN</span><code>{integration.install}</code></div><div className="integration-codebar"><span>{integration.language}</span><button type="button" onClick={copy}><Copy size={14}/> Copy code</button></div><pre tabIndex={0}><code>{integration.code}</code></pre></div>}</article>;
}
