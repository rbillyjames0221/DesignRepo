import { buttonAndBadgeRecipes } from "./packs/buttons-badges";
import { cardRecipes } from "./packs/cards";
import { inputAndFeedbackRecipes } from "./packs/inputs-feedback";
import { navigationAndPatternRecipes } from "./packs/navigation-patterns";
import { marketingCommerceAuthTemplates } from "./packs/templates-marketing";
import { applicationTemplates } from "./packs/templates-apps";
import type { UXGuidance } from "./expansion-types";
export type CodeLanguage = "React TSX" | "React JSX" | "HTML + CSS" | "Vue" | "Svelte";
export type ItemKind = "Component" | "Pattern" | "Template";

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  category: string;
  kind: ItemKind;
  tags: string[];
  featured?: boolean;
  updated?: boolean;
  markup: string;
  css: string;
  snippets: Record<CodeLanguage, string>;
  segment?: string;
  ux?: UXGuidance;
}
export interface Resource {
  name: string;
  url: string;
  description: string;
  type: string;
  note: string;
}
const lines = (...items: string[]) => items.join("\n");

function snippetsFor(title: string, markup: string, css: string): Record<CodeLanguage, string> {
  const name = title.replace(/[^a-zA-Z0-9]+/g, " ").trim().split(" ").map((word) => word[0].toUpperCase() + word.slice(1)).join("");
  // Convert common portable HTML attributes to valid React JSX, including inline styles.
  const htmlToJSX = (html: string): string => html
    .replace(/\bclass=/g, "className=")
    .replace(/\bfor=/g, "htmlFor=")
    .replace(/\bautocomplete=/gi, "autoComplete=")
    .replace(/\bmaxlength=/gi, "maxLength=")
    .replace(/\binputmode=/gi, "inputMode=")
    .replace(/\btabindex=/gi, "tabIndex=")
    .replace(/\breadonly(?=[\s/>])/gi, "readOnly")
    .replace(/\bchecked(?=[\s/>])/gi, "defaultChecked")
    .replace(/\bautofocus(?=[\s/>])/gi, "autoFocus")
    .replace(/\bstyle="([^"]*)"/g, (_all, inline: string) => {
      const fields = inline.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
        const colon = part.indexOf(":");
        if (colon === -1) return "";
        const property = part.slice(0, colon).trim().replace(/-([a-z])/g, (_m, character: string) => character.toUpperCase());
        return JSON.stringify(property) + ":" + JSON.stringify(part.slice(colon + 1).trim());
      }).filter(Boolean);
      return "style={{" + fields.join(",") + "}}";
    })
    // JSX requires self-closing void elements.
    .replace(/<(input|hr|br|img)(\s[^>]*?)?(?<!\/)>/gi, (_all, tag: string, attrs: string = "") => "<" + tag + attrs + " />");
  const jsx = htmlToJSX(markup);
  const react = lines(
    "// Presentation example: connect real handlers, state, validation and data yourself.",
    "export default function " + name + "() {",
    "  return (",
    "    <>",
    "      <style>{" + JSON.stringify(css) + "}</style>",
    "      " + jsx,
    "    </>",
    "  );",
    "}"
  );
  return {
    "React TSX": react,
    "React JSX": react,
    "HTML + CSS": "<style>\n" + css + "\n</style>\n" + markup,
    Vue: "<template>\n  " + markup + "\n</template>\n\n<style scoped>\n" + css + "\n</style>",
    Svelte: markup + "\n\n<style>\n" + css + "\n</style>"
  };
}
function item(
  id: string, title: string, category: string, kind: ItemKind, description: string,
  tags: string[], markup: string, css: string, opts: { featured?: boolean; updated?: boolean } = {}
): CatalogItem {
  // Generate each language representation only when a user opens or copies the source.
  // Avoid shipping five repeated CSS payloads per item during initial catalog browsing.
  let cached: Record<CodeLanguage, string> | undefined;
  return {
    id, title, category, kind, description, tags, markup, css,
    get snippets() {
      if (!cached) cached = snippetsFor(title, markup, css);
      return cached;
    },
    ...opts
  };
}

export const catalog: CatalogItem[] = [
  item("button-primary","Primary button","Buttons","Component","Clear hierarchy, confident color and a generously sized target.",["Action","Accessible","Essential"],
    '<button type="button" class="dr-primary">Get started <span aria-hidden="true">↗</span></button>',
    ".dr-primary{display:inline-flex;align-items:center;gap:12px;border:0;border-radius:12px;padding:12px 18px;background:#635bff;color:white;font:600 14px system-ui;cursor:pointer;min-height:44px;transition:background .2s}.dr-primary:hover{background:#5146eb}.dr-primary:focus-visible{outline:3px solid #afaaff;outline-offset:3px}",{featured:true}),
  item("button-gradient","Gradient button","Buttons","Component","A vibrant call to action with restrained, modern gradients.",["Gradient","CTA","OKLCH"],
    '<button type="button" class="dr-gradient">Explore library <span aria-hidden="true">↗</span></button>',
    ".dr-gradient{border:0;border-radius:12px;padding:12px 18px;min-height:44px;background:linear-gradient(120deg,oklch(62% .23 285),oklch(66% .21 325));box-shadow:0 8px 22px #815fff36;color:white;font:600 14px system-ui;cursor:pointer}.dr-gradient:focus-visible{outline:3px solid #b4a8ff;outline-offset:3px}",{featured:true,updated:true}),
  item("button-outline","Outline button","Buttons","Component","Subtle action contrast without competing with the primary CTA.",["Secondary","Border","Neutral"],
    '<button type="button" class="dr-outline">View documentation <span aria-hidden="true">↗</span></button>',
    ".dr-outline{border:1px solid #d9d9e5;border-radius:12px;padding:12px 18px;min-height:44px;background:white;color:#202038;font:600 14px system-ui;cursor:pointer}.dr-outline:hover{background:#f6f5ff}.dr-outline:focus-visible{outline:3px solid #b4a8ff;outline-offset:3px}"),
  item("button-soft","Soft button","Buttons","Component","A low-emphasis button using a tinted surface and matching ink.",["Soft","Secondary"],
    '<button type="button" class="dr-soft">Manage settings</button>',
    ".dr-soft{border:0;border-radius:12px;padding:12px 19px;min-height:44px;background:#eeedff;color:#5548db;font:600 14px system-ui;cursor:pointer}.dr-soft:hover{background:#dedaff}.dr-soft:focus-visible{outline:3px solid #afaaff;outline-offset:3px}"),
  item("button-pill","Pill button","Buttons","Component","A rounded, approachable shape for filters and compact actions.",["Rounded","Filter"],
    '<button type="button" class="dr-pill">See all components <span aria-hidden="true">→</span></button>',
    ".dr-pill{border:1px solid #dedee8;border-radius:999px;padding:12px 20px;min-height:44px;background:white;color:#202033;font:600 14px system-ui;cursor:pointer}.dr-pill:hover{border-color:#867cfa}.dr-pill:focus-visible{outline:3px solid #aaa1ff;outline-offset:3px}"),
  item("button-glow","Glow button","Buttons","Component","A single special-effect treatment intended for rare moments.",["Glow","Accent","Motion"],
    '<button type="button" class="dr-glow">Launch workspace <span aria-hidden="true">✦</span></button>',
    ".dr-glow{border:1px solid #9a8dff;border-radius:12px;padding:12px 19px;min-height:44px;background:#281d67;color:white;font:600 14px system-ui;cursor:pointer;box-shadow:0 0 0 5px #7865ff20,0 0 32px #9178ff6d}.dr-glow:focus-visible{outline:3px solid #b4a8ff;outline-offset:5px}"),
  item("button-icon","Icon button","Buttons","Component","An icon-only action with an accessible label and visible focus.",["Icon","Toolbar","Accessible"],
    '<button type="button" class="dr-icon" aria-label="Add new item"><span aria-hidden="true">＋</span></button>',
    ".dr-icon{width:48px;height:48px;display:grid;place-items:center;border:1px solid #dcdce8;border-radius:14px;background:white;color:#4f46e5;font:600 24px system-ui;cursor:pointer}.dr-icon:hover{background:#f5f3ff}.dr-icon:focus-visible{outline:3px solid #aaa1ff;outline-offset:3px}"),
  item("button-danger","Destructive button","Buttons","Component","A clear destructive affordance without relying on color alone.",["Danger","Confirmation"],
    '<button type="button" class="dr-danger">Delete project</button>',
    ".dr-danger{border:0;border-radius:12px;padding:12px 18px;min-height:44px;background:#d93854;color:white;font:600 14px system-ui;cursor:pointer}.dr-danger:hover{background:#b82842}.dr-danger:focus-visible{outline:3px solid #ff9aaa;outline-offset:3px}"),
  item("button-loading","Loading button","Buttons","Component","Communicate async progress and prevent accidental repeated actions.",["Loading","Feedback","Async"],
    '<button type="button" class="dr-loading" disabled aria-busy="true"><span aria-hidden="true" class="dr-spinner"></span> Saving changes</button>',
    ".dr-loading{display:inline-flex;align-items:center;gap:10px;border:0;border-radius:12px;padding:12px 18px;min-height:44px;background:#635bff;color:white;font:600 14px system-ui;opacity:.85}.dr-spinner{width:15px;height:15px;border:2px solid #ffffff75;border-top-color:white;border-radius:50%;animation:dr-spin .8s linear infinite}@keyframes dr-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.dr-spinner{animation:none}}"),
  item("badge-status","Status badge","Badges","Component","A short state label with a dot, text and soft semantic color.",["Status","Semantic"],
    '<span class="dr-status"><span class="dr-dot" aria-hidden="true"></span> All systems operational</span>',
    ".dr-status{display:inline-flex;align-items:center;gap:9px;border:1px solid #c3ead1;border-radius:999px;padding:8px 13px;background:#f0fdf5;color:#166c3e;font:600 12px system-ui}.dr-dot{width:7px;height:7px;border-radius:50%;background:#1cad63}"),
  item("badge-count","Notification badge","Badges","Component","Readable count display with enough contrast in small spaces.",["Notification","Count"],
    '<span class="dr-count">Messages <span class="dr-count-bubble">12</span></span>',
    ".dr-count{display:inline-flex;align-items:center;gap:12px;font:600 14px system-ui;color:#25243a}.dr-count-bubble{display:grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:999px;background:#635bff;color:white;font:700 12px system-ui}"),
  item("input-search","Search field","Inputs","Component","A straightforward search control with a helpful keyboard hint.",["Search","Input","Keyboard"],
    '<label class="dr-search-label" for="dr-search">Search the library</label><div class="dr-search-wrap"><span aria-hidden="true">⌕</span><input id="dr-search" type="search" placeholder="Search components..." /><kbd>⌘ K</kbd></div>',
    ".dr-search-label{display:block;font:600 12px system-ui;color:#55536c;margin-bottom:9px}.dr-search-wrap{display:flex;align-items:center;gap:10px;max-width:320px;border:1px solid #dad9e8;border-radius:12px;padding:0 12px;background:white;color:#777388}.dr-search-wrap input{min-width:0;flex:1;padding:12px 0;border:0;outline:0;background:transparent;font:14px system-ui;color:#26243b}.dr-search-wrap:focus-within{outline:3px solid #d7d2ff}.dr-search-wrap kbd{white-space:nowrap;font:12px system-ui;color:#8a879a}"),
  item("input-email","Email field","Inputs","Component","An accessible labeled input with clear help text and focus.",["Form","Validation"],
    '<div class="dr-field"><label for="dr-email">Email address</label><input id="dr-email" type="email" autocomplete="email" placeholder="you@company.com" /><small>We will never share your email.</small></div>',
    ".dr-field{display:grid;gap:8px;max-width:310px;font:14px system-ui;color:#27253b}.dr-field label{font-weight:600}.dr-field input{border:1px solid #dad9e8;border-radius:11px;padding:12px 14px;min-height:44px;background:white;color:#27253b}.dr-field input:focus-visible{outline:3px solid #d7d2ff}.dr-field small{color:#777388;font-size:12px}"),
  item("toggle-switch","Toggle switch","Controls","Component","Use a switch for immediately applied on/off settings.",["Boolean","Settings"],
    '<label class="dr-switch-row"><span>Email notifications</span><input class="dr-switch-input" type="checkbox" role="switch" checked /><span class="dr-switch-track" aria-hidden="true"></span></label>',
    ".dr-switch-row{display:inline-flex;align-items:center;gap:18px;font:600 14px system-ui;color:#29253d;cursor:pointer}.dr-switch-input{position:absolute;opacity:0;width:1px;height:1px}.dr-switch-track{width:45px;height:26px;background:#d3d3dd;border-radius:99px;position:relative;transition:background .2s}.dr-switch-track:before{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;background:white;border-radius:50%;box-shadow:0 1px 3px #0002;transition:transform .2s}.dr-switch-input:checked+.dr-switch-track{background:#635bff}.dr-switch-input:checked+.dr-switch-track:before{transform:translateX(19px)}.dr-switch-input:focus-visible+.dr-switch-track{outline:3px solid #b7adff;outline-offset:3px}"),
  item("segmented-control","Segmented control","Controls","Component","Reduce choice complexity with compact, visible selection.",["Selection","Tabs"],
    '<div class="dr-segment" role="group" aria-label="View mode"><button type="button" aria-pressed="true">Preview</button><button type="button" aria-pressed="false">Code</button></div>',
    ".dr-segment{display:inline-flex;gap:3px;padding:4px;border:1px solid #e3e1eb;border-radius:13px;background:#f5f5f9}.dr-segment button{border:0;border-radius:9px;padding:9px 15px;min-height:36px;background:transparent;color:#777387;font:600 12px system-ui;cursor:pointer}.dr-segment button[aria-pressed=true]{background:white;color:#24223b;box-shadow:0 1px 4px #17132313}.dr-segment button:focus-visible{outline:3px solid #b7adff}"),
  item("card-glass","Glass surface","Cards","Component","Translucent material with a fallback and sufficient text contrast.",["Glass","Surface","Depth"],
    '<article class="dr-glass"><span>✳ Featured</span><h3>Beautiful by default.</h3><p>Build a calmer workspace with purposeful layers.</p></article>',
    ".dr-glass{max-width:270px;padding:24px;border:1px solid #ffffff9b;border-radius:18px;background:linear-gradient(135deg,#f2eaffc9,#dce9ffc7);box-shadow:0 14px 35px #655e9b20;backdrop-filter:blur(12px);color:#29223e;font:14px system-ui}.dr-glass span{font-size:11px;font-weight:700;color:#6c54c5}.dr-glass h3{font-size:18px;margin:12px 0 8px}.dr-glass p{color:#6f6780;line-height:1.5;margin:0}"),
  item("card-stat","Analytics stat","Cards","Component","A KPI card with hierarchy, context and a meaningful trend label.",["Dashboard","Analytics","Metric"],
    '<article class="dr-stat"><div class="dr-stat-head">Total revenue <span aria-hidden="true">↗</span></div><strong>$28,450</strong><p><b>↑ 12.8%</b> vs. last month</p></article>',
    ".dr-stat{width:250px;padding:22px;border:1px solid #e5e3ee;border-radius:17px;background:white;box-shadow:0 8px 20px #17132308;color:#242137;font:14px system-ui}.dr-stat-head{display:flex;justify-content:space-between;color:#777388;font-weight:600}.dr-stat strong{display:block;font-size:30px;letter-spacing:-1px;margin-top:14px}.dr-stat p{color:#777388;font-size:12px;margin:12px 0 0}.dr-stat b{color:#18945c}"),
  item("alert-success","Success alert","Feedback","Component","An affirmative message that communicates result and next steps.",["Alert","Feedback"],
    '<div role="status" class="dr-alert"><span class="dr-alert-icon" aria-hidden="true">✓</span><div><strong>Changes saved</strong><p>Your preferences are up to date.</p></div></div>',
    ".dr-alert{display:flex;gap:12px;width:min(100%,360px);padding:15px 17px;border:1px solid #c8ebd4;border-radius:14px;background:#f2fdf6;color:#1b5b3a;font:13px system-ui}.dr-alert-icon{display:grid;place-items:center;flex:0 0 26px;height:26px;border-radius:8px;background:#d4f6df;font-weight:700}.dr-alert strong{display:block;margin:1px 0 5px}.dr-alert p{margin:0;color:#3e7553}"),
  item("progress-linear","Progress indicator","Feedback","Component","A progress bar with a numeric value exposed to assistive tech.",["Progress","Async"],
    '<div class="dr-progress"><div><span>Uploading assets</span><strong>72%</strong></div><div class="dr-track" role="progressbar" aria-label="Uploading assets" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100"><span></span></div></div>',
    ".dr-progress{width:min(100%,320px);font:600 13px system-ui;color:#353147}.dr-progress>div:first-child{display:flex;justify-content:space-between;margin-bottom:12px}.dr-progress strong{color:#635bff}.dr-track{height:8px;overflow:hidden;border-radius:10px;background:#e9e7f5}.dr-track span{display:block;width:72%;height:100%;border-radius:10px;background:linear-gradient(90deg,#7769ff,#a989fd)}"),
  item("feedback-skeleton","Skeleton loader","Feedback","Component","Use low-distraction placeholders while data is genuinely pending.",["Loading","Skeleton"],
    '<div class="dr-skeleton" aria-hidden="true"><div class="dr-skeleton-avatar"></div><div class="dr-skeleton-lines"><div></div><div></div></div></div>',
    ".dr-skeleton{display:flex;align-items:center;gap:13px;width:260px}.dr-skeleton-avatar{width:45px;height:45px;border-radius:50%;background:#e6e5ed}.dr-skeleton-lines{flex:1;display:grid;gap:10px}.dr-skeleton-lines div{height:10px;background:#e6e5ed;border-radius:8px}.dr-skeleton-lines div:last-child{width:65%}"),
  item("tabs-underline","Underline tabs","Navigation","Component","Support frequent section switching with an unmistakable active state.",["Tabs","Navigation"],
    '<nav class="dr-tabs" aria-label="Workspace sections"><a href="#overview" aria-current="page">Overview</a><a href="#analytics">Analytics</a><a href="#settings">Settings</a></nav>',
    ".dr-tabs{display:flex;gap:22px;border-bottom:1px solid #e4e2eb;font:600 13px system-ui}.dr-tabs a{padding:12px 1px;color:#7c778d;text-decoration:none}.dr-tabs a[aria-current=page]{color:#635bff;border-bottom:2px solid #635bff}.dr-tabs a:focus-visible{outline:3px solid #b7adff;outline-offset:2px}"),
  item("breadcrumb","Breadcrumb trail","Navigation","Component","Orient the user in deeper content with compact wayfinding.",["Navigation","Hierarchy"],
    '<nav aria-label="Breadcrumb" class="dr-crumbs"><ol><li><a href="/">Home</a></li><li aria-hidden="true">/</li><li><a href="/components">Components</a></li><li aria-hidden="true">/</li><li aria-current="page">Buttons</li></ol></nav>',
    ".dr-crumbs ol{display:flex;flex-wrap:wrap;gap:10px;align-items:center;list-style:none;margin:0;padding:0;color:#a19dac;font:13px system-ui}.dr-crumbs a{color:#77738b;text-decoration:none}.dr-crumbs a:hover{text-decoration:underline}.dr-crumbs li[aria-current=page]{color:#342d4e;font-weight:700}"),
  item("pattern-empty-state","Empty state","Patterns","Pattern","Give a useful next action instead of an unhelpful blank canvas.",["Empty state","Onboarding"],
    '<div class="dr-empty"><div class="dr-empty-icon" aria-hidden="true">✧</div><strong>Nothing here yet</strong><p>Start by creating your first collection.</p><button type="button">Create collection</button></div>',
    ".dr-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;font:13px system-ui;color:#302d44}.dr-empty-icon{display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:#eeebff;color:#7566e9;font-size:28px}.dr-empty strong{font-size:15px;margin-top:4px}.dr-empty p{color:#898598;margin:0 0 4px}.dr-empty button{border:0;border-radius:10px;padding:10px 16px;min-height:42px;background:#635bff;color:white;font-weight:600;cursor:pointer}"),
  item("pattern-notification","Notification item","Patterns","Pattern","Pair a clear icon, contextual text and an explicit time marker.",["Notification","Inbox"],
    '<article class="dr-notice"><div class="dr-notice-ava" aria-hidden="true">✦</div><div><strong>New design approved</strong><p>Your dashboard concept is ready to ship.</p><small>Just now</small></div></article>',
    ".dr-notice{display:flex;gap:13px;align-items:flex-start;max-width:300px;font:13px system-ui;color:#312c47}.dr-notice-ava{display:grid;place-items:center;width:38px;height:38px;flex-shrink:0;border-radius:13px;background:#ece8ff;color:#7763f2;font-size:20px}.dr-notice strong{font-size:13px}.dr-notice p{margin:5px 0;color:#77728a;line-height:1.45}.dr-notice small{color:#a19ba9}"),
  item("template-pricing","Pricing card","Templates","Template","A conversion-focused pricing pattern with scannable value.",["Pricing","Marketing","SaaS"],
    '<article class="dr-price"><span>FOR TEAMS</span><h3>Pro workspace</h3><div><strong>$29</strong> / month</div><p>Everything you need to design together.</p><button type="button">Start free trial →</button></article>',
    ".dr-price{width:270px;max-width:100%;padding:24px;border:1px solid #dbd7ff;border-radius:18px;background:white;box-shadow:0 12px 30px #5f53b514;font:13px system-ui;color:#252238}.dr-price>span{color:#7566ec;font-size:11px;font-weight:800;letter-spacing:1px}.dr-price h3{font-size:19px;margin:12px 0 15px}.dr-price strong{font-size:30px;letter-spacing:-1px}.dr-price p{line-height:1.5;color:#77748a}.dr-price button{width:100%;border:0;border-radius:11px;padding:12px;background:#635bff;color:white;font-weight:700;cursor:pointer;margin-top:8px}"),
  item("template-login","Sign-in form","Templates","Template","A minimal authentication layout with clear labels and directions.",["Form","Authentication"],
    '<form class="dr-login"><h3>Welcome back</h3><p>Sign in to your workspace.</p><label for="login-email">Email</label><input id="login-email" type="email" autocomplete="email" required placeholder="name@company.com" /><label for="login-password">Password</label><input id="login-password" type="password" autocomplete="current-password" required placeholder="••••••••" /><button type="submit">Continue →</button></form>',
    ".dr-login{display:grid;gap:8px;width:260px;font:13px system-ui;color:#29253e}.dr-login h3{font-size:20px;margin:0}.dr-login p{color:#8a8698;margin:0 0 9px}.dr-login label{font-weight:600;margin-top:5px}.dr-login input{padding:11px 12px;min-height:42px;border:1px solid #dcd9e9;border-radius:10px;background:white;color:#28233d}.dr-login input:focus-visible{outline:3px solid #d5ceff}.dr-login button{padding:11px;border:0;border-radius:10px;background:#635bff;color:white;font-weight:700;cursor:pointer;margin-top:8px}"),
  item("template-dashboard","Dashboard overview","Templates","Template","A compact dashboard composition with legible metric hierarchy.",["Dashboard","Analytics","SaaS"],
    '<section class="dr-dashboard"><header>Overview <span>↗ This week</span></header><div class="dr-dashboard-cols"><article><small>Revenue</small><strong>$24.8k</strong><span>↑ 18.2%</span></article><article><small>Active users</small><strong>1,284</strong><span>↑ 7.4%</span></article></div></section>',
    ".dr-dashboard{width:310px;max-width:100%;border:1px solid #e5e2ef;border-radius:15px;padding:16px;background:white;color:#25223b;font:13px system-ui}.dr-dashboard header{display:flex;justify-content:space-between;font-weight:700;margin-bottom:14px}.dr-dashboard header span{color:#938ca4;font-size:11px}.dr-dashboard-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dr-dashboard article{display:grid;gap:8px;border:1px solid #edeaf4;border-radius:10px;padding:13px 10px}.dr-dashboard small{font-size:10px;color:#7c768c}.dr-dashboard strong{font-size:23px;letter-spacing:-.6px}.dr-dashboard article span{color:#19865a;font-size:11px;font-weight:700}")
];

// The authored packs render as real HTML/CSS, and the exact same markup powers copyable snippets.
const recipes = [...buttonAndBadgeRecipes, ...cardRecipes, ...inputAndFeedbackRecipes, ...navigationAndPatternRecipes, ...marketingCommerceAuthTemplates, ...applicationTemplates];
const usedIds = new Set(catalog.map((entry) => entry.id));
for (const recipe of recipes) {
  if (usedIds.has(recipe.id)) throw new Error("Duplicate design recipe: " + recipe.id);
  usedIds.add(recipe.id);
  catalog.push({ ...item(recipe.id, recipe.title, recipe.category, recipe.kind, recipe.description, recipe.tags, recipe.markup, recipe.css), segment: recipe.segment, ux: recipe.ux, updated: true });
}

export const categories = ["All", "Buttons", "Cards", "Inputs", "Controls", "Badges", "Feedback", "Navigation", "Patterns", "Templates"];
export const templateSegments = ["All", ...new Set(catalog.filter((entry) => entry.kind === "Template").map((entry) => entry.segment).filter((segment): segment is string => !!segment))];


export const hacks = [
  { name: "Concentric radius", desc: "When nesting rounded surfaces, reduce the inner corner radius by roughly the inset distance.", tip: "A 24px outer radius with 8px padding often pairs with a 16px inner radius." },
  { name: "Alpha borders", desc: "Use translucent borders to establish separation without heavy outlines.", tip: "Try a light overlay border on layered surfaces; verify contrast in both themes." },
  { name: "OKLCH palettes", desc: "Adjust perceptual lightness and chroma to make color steps more even.", tip: "Define semantic tokens in oklch() instead of selecting arbitrary hex shades." },
  { name: "OKLCH gradients", desc: "Interpolate colors in a perceptually useful space to reduce muddy midpoints.", tip: "Use in oklch color interpolation where supported, plus a fallback." },
  { name: "Matched icon weight", desc: "Keep icons visually harmonious by sharing a stroke width and optical size.", tip: "Use a consistent 1.75–2px icon stroke with a 20–24px viewport." },
  { name: "Masked edges", desc: "Fade overflowing content rather than letting it cut off abruptly.", tip: "mask-image: linear-gradient(to right, black 82%, transparent)." },
  { name: "Blurred icon swaps", desc: "Give directional swaps a brief blur, not a long distracting entrance.", tip: "Use a 120–180ms transform and opacity; respect reduced motion." },
  { name: "Dark mode depth", desc: "Use subtle surface elevation and border contrasts; shadows alone often disappear.", tip: "Layer neutral tones and low-alpha white borders in dark mode." },
  { name: "Dynamic viewport", desc: "Use modern viewport units to account for browser chrome on mobile.", tip: "Use 100dvh when a panel must fit visible height; keep a 100vh fallback." },
  { name: "Multiply blending", desc: "Blend imagery into backgrounds when appropriate rather than surrounding it with a white box.", tip: "mix-blend-mode: multiply; check that color meaning and contrast survive." }
];

export const principles = [
  { name: "Squash & stretch", group: "Motion", desc: "Express physicality without changing readability." },
  { name: "Anticipation wind-up", group: "Motion", desc: "A small cue can prepare someone for a larger action." },
  { name: "Staging the focus", group: "Motion", desc: "Direct attention toward the important state change." },
  { name: "Pose to pose", group: "Motion", desc: "Define meaningful key states before transitions." },
  { name: "Follow through", group: "Motion", desc: "Let motion settle naturally, without delaying control." },
  { name: "Slow in & slow out", group: "Motion", desc: "Ease motion to avoid abrupt or mechanical starts." },
  { name: "Moving in arcs", group: "Motion", desc: "Natural trajectories can work for spatial transitions." },
  { name: "Secondary action", group: "Motion", desc: "Small supplemental motion should never steal focus." },
  { name: "Snappy timing", group: "Motion", desc: "Keep routine feedback quick, especially for repeated actions." },
  { name: "Exaggerated feedback", group: "Motion", desc: "Use elevated feedback only for significant events." },
  { name: "Solid drawing in 3D", group: "Animation", desc: "Maintain convincing spatial volume and perspective." },
  { name: "Overall appeal", group: "Animation", desc: "Create cohesion through shape, color and rhythm." },
  { name: "Fitts's law", group: "UX", desc: "Easy-to-reach, larger targets reduce pointing effort." },
  { name: "Bigger hit areas", group: "UX", desc: "Keep interactive areas large even when icons are small." },
  { name: "Hick's law", group: "UX", desc: "Too many competing choices increase decision time." },
  { name: "Miller's law", group: "UX", desc: "Group meaningful information; do not treat 7±2 as a hard UI limit." },
  { name: "Doherty threshold", group: "UX", desc: "Responsive feedback sustains flow; show progress for slow operations." },
  { name: "Postel's law", group: "UX", desc: "Accept reasonable variations in user input, then explain normalization." },
  { name: "Jakob's law", group: "UX", desc: "Conventions reduce learning cost; innovate selectively." },
  { name: "Frequency of use", group: "UX", desc: "The more a control is used, the less its animation should get in the way." }
];

export const resources: Resource[] = [
  { name: "shadcn/ui", url: "https://ui.shadcn.com", description: "Copyable React components and an open registry format.", type: "Source-first", note: "The architectural starting point for DesignRepo." },
  { name: "Base UI", url: "https://base-ui.com", description: "Accessible, unstyled React component primitives.", type: "Primitives", note: "Default base for new shadcn projects as of July 2026." },
  { name: "Radix Primitives", url: "https://www.radix-ui.com/primitives", description: "Reliable accessible interaction primitives for React.", type: "Primitives", note: "Strong choice for mature keyboard and focus behavior." },
  { name: "Material UI", url: "https://mui.com/material-ui/", description: "Comprehensive Material Design implementation and theming.", type: "Component library", note: "Excellent reference for systematic variants and design tokens." },
  { name: "Mantine", url: "https://mantine.dev", description: "Rich React components, hooks and app foundations.", type: "Component library", note: "Useful for data-heavy products and sophisticated inputs." },
  { name: "Chakra UI", url: "https://chakra-ui.com", description: "Composable, accessible React system with theme recipes.", type: "Component library", note: "Good example of semantic tokens and component slots." },
  { name: "React Aria", url: "https://react-spectrum.adobe.com/react-aria/", description: "Accessible behavior and components across complex UI patterns.", type: "Primitives", note: "Great for internationalization and keyboard patterns." },
  { name: "Ant Design", url: "https://ant.design", description: "Enterprise-focused React components and patterns.", type: "Component library", note: "Study density, tables, forms and admin workflows." },
  { name: "daisyUI", url: "https://daisyui.com", description: "Tailwind-based semantic component classes and themes.", type: "CSS library", note: "Fast way to compare theme and class-name approaches." },
  { name: "Headless UI", url: "https://headlessui.com", description: "Unstyled, accessible UI for React and Vue.", type: "Primitives", note: "Useful when design ownership matters." },
  { name: "Magic UI", url: "https://magicui.design", description: "Animated and visually distinctive UI recipes.", type: "Inspiration", note: "Apply sparingly and offer reduced-motion alternatives." },
  { name: "Aceternity UI", url: "https://ui.aceternity.com", description: "Animated React sections and visual effects.", type: "Inspiration", note: "Great for exploring marketing motion rather than routine controls." },
  { name: "React Bits", url: "https://reactbits.dev", description: "Interaction and animation-focused React examples.", type: "Inspiration", note: "Check individual example dependencies before borrowing ideas." },
  { name: "Motion", url: "https://motion.dev", description: "Animation utilities and React animation patterns.", type: "Animation", note: "Support prefers-reduced-motion and prioritize transform/opacity." }
];

export type Integration = { id: string; name: string; description: string; language: string; install: string; code: string };
export const integrations: Integration[] = [
  {
    id: "node", name: "Express API", language: "Node.js", description: "Create a standalone backend endpoint for serving a component catalog.",
    install: "npm install express",
    code: lines(
      'import express from "express";',
      'const app = express();',
      'const components = [',
      '  { id: "button-primary", title: "Primary button" },',
      '  { id: "button-gradient", title: "Gradient button" }',
      '];',
      'app.get("/api/components", (_req, res) => {',
      '  res.json({ count: components.length, items: components });',
      '});',
      'app.listen(3001, () => console.log("API on :3001"));'
    )
  },
  {
    id: "rust", name: "Axum API", language: "Rust", description: "A type-safe Rust HTTP service that returns registry metadata.",
    install: "cargo add axum && cargo add tokio --features full && cargo add serde_json",
    code: lines(
      'use axum::{routing::get, Json, Router};',
      'use serde_json::{json, Value};',
      '',
      'async fn components() -> Json<Value> {',
      '    Json(json!({ "items": [',
      '        { "id": "button-primary", "title": "Primary button" },',
      '        { "id": "button-gradient", "title": "Gradient button" }',
      '    ] }))',
      '}',
      '',
      '#[tokio::main]',
      'async fn main() {',
      '    let app = Router::new().route("/api/components", get(components));',
      '    let listener = tokio::net::TcpListener::bind("127.0.0.1:3001")',
      '        .await.expect("bind");',
      '    axum::serve(listener, app).await.expect("server");',
      '}'
    )
  },
  {
    id: "python", name: "FastAPI endpoint", language: "Python", description: "Serve UI metadata to frontend clients from a Python service.",
    install: "pip install fastapi uvicorn",
    code: lines(
      "from fastapi import FastAPI",
      "app = FastAPI()",
      "",
      '@app.get("/api/components")',
      "def components():",
      '    return {"items": [',
      '        {"id": "button-primary", "title": "Primary button"},',
      '        {"id": "button-gradient", "title": "Gradient button"}',
      "    ]}",
      "",
      "# Start with: uvicorn main:app --reload --port 3001"
    )
  },
  {
    id: "go", name: "Go HTTP server", language: "Go", description: "Expose a small catalog endpoint with only the standard library.",
    install: "go run main.go",
    code: lines(
      'package main',
      'import ("encoding/json"; "log"; "net/http")',
      'func main() {',
      '  http.HandleFunc("/api/components", func(w http.ResponseWriter, r *http.Request) {',
      '    if r.Method != http.MethodGet { w.WriteHeader(405); return }',
      '    w.Header().Set("Content-Type", "application/json")',
      '    json.NewEncoder(w).Encode(map[string]any{"items": []string{"button-primary", "button-gradient"}})',
      '  })',
      '  log.Fatal(http.ListenAndServe(":3001", nil))',
      '}'
    )
  },
  {
    id: "next", name: "Next.js route handler", language: "TypeScript", description: "A built-in API route: DesignRepo itself exposes GET /api/catalog.",
    install: "curl http://localhost:3000/api/catalog",
    code: lines(
      'import { NextResponse } from "next/server";',
      '',
      'export function GET() {',
      '  return NextResponse.json({',
      '    items: [{ id: "button-primary", title: "Primary button" }]',
      '  });',
      '}'
    )
  }
];
