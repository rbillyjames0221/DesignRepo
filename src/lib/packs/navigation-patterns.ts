import type { UIRecipe } from "../expansion-types";

type Spec=[string,string,string,string,string,string,string?];
const navSpecs:Spec[] = [
 ["nav-floating","Floating navigation","A floating toolbar with one selected destination.",
 '<nav aria-label="Workspace navigation"><a href="#home" aria-current="page">⌂ Home</a><a href="#projects">◈ Projects</a><a href="#activity">⌁ Activity</a></nav>',
 "background:#fff;border:1px solid #ebe7f4;border-radius:999px;box-shadow:0 7px 24px #40357a16;","Navigation,Pill","Keep primary destinations few and recognizable."],
 ["nav-topbar","Compact product navbar","A small top navigation header with clear primary action.",
 '<nav aria-label="Sample product navigation"><span class="brand">◈ Nova</span><a href="#features">Features</a><a href="#pricing">Pricing</a><button type="button">Get started ↗</button></nav>',
 "background:#fff;border:1px solid #e9e6f0;border-radius:11px;","Header,SaaS","Limit top-level choices; give the main task a visible action."],
 ["nav-bottom","Mobile bottom bar","A familiar bottom bar with three labeled destinations.",
 '<nav aria-label="Mobile navigation"><a href="#feed" aria-current="page"><b>⌂</b>Home</a><a href="#search"><b>⌕</b>Explore</a><a href="#profile"><b>◉</b>Profile</a></nav>',
 "background:#fff;border:1px solid #e6e2ee;border-radius:17px;box-shadow:0 8px 22px #53477815;","Mobile,Tabs","Place frequently used destinations at the bottom on mobile."],
 ["nav-numbered","Numbered steps","A clear three-stage process with a labeled current step.",
 '<nav aria-label="Checkout progress"><span class="done">✓ <small>Details</small></span><i></i><span class="active">2 <small>Payment</small></span><i></i><span>3 <small>Confirm</small></span></nav>',
 "border:0;background:transparent;","Steps,Checkout","Set expectations without trapping users in a linear flow."],
 ["nav-pagination","Pagination controls","Accessible previous/next controls with a page indicator.",
 '<nav aria-label="Results pages"><a href="#previous">←</a><a href="#page1">1</a><a href="#page2" aria-current="page">2</a><a href="#page3">3</a><a href="#next">→</a></nav>',
 "border:0;background:transparent;","Pagination,Results","Preserve location and filter state when pages change."],
 ["nav-breadcrumbs","Long breadcrumb","Compact hierarchical navigation for deeper pages.",
 '<nav aria-label="Breadcrumb"><a href="#root">Workspace</a><span>/</span><a href="#projects">Projects</a><span>/</span><b aria-current="page">Overview</b></nav>',
 "border:0;background:transparent;","Breadcrumb,Hierarchy","Use when the information hierarchy is meaningful."],
 ["nav-tabs-soft","Soft segmented tabs","Switch between two related views with a visible active state.",
 '<div class="navtab" role="group" aria-label="Content view"><button type="button" aria-pressed="true">Overview</button><button type="button" aria-pressed="false">Activity</button><button type="button" aria-pressed="false">Settings</button></div>',
 "background:#f3f1f9;border:1px solid #e6e3ed;border-radius:12px;padding:4px;","Tabs,Segmented","Use a stable tab position when views change."],
 ["nav-sidebar-mini","Mini sidebar","A readable compact sidebar for smaller workspaces.",
 '<nav aria-label="Sidebar example"><strong>◈ NORTHSTAR</strong><a href="#overview" aria-current="page">◉ Overview</a><a href="#analytics">▥ Analytics</a><a href="#files">▤ Files</a><a href="#settings">⚙ Settings</a></nav>',
 "background:#28233e;color:#eeeafa;border:0;border-radius:16px;max-width:240px;","Sidebar,Dashboard","Keep navigation grouping stable and label all icons."],
 ["nav-command","Command menu panel","Fast keyboard-inspired menu for frequent actions.",
 '<div class="command"><div class="command-search">⌕ <span>Search commands...</span><kbd>⌘ K</kbd></div><div class="command-item">✚ Create project <small>↵</small></div><div class="command-item">◇ Open recent <small>→</small></div><div class="command-item">⚙ Preferences <small>→</small></div></div>',
 "background:#fff;border:1px solid #e8e5ef;border-radius:15px;padding:9px;box-shadow:0 15px 35px #22213f18;","Command,Keyboard","Pair command menus with visible navigation for discoverability."],
 ["nav-linklist","Table of contents","A simple document outline showing the active section.",
 '<nav class="outline" aria-label="On this page"><strong>ON THIS PAGE</strong><a href="#introduction" aria-current="page">Introduction</a><a href="#implementation">Implementation</a><a href="#accessibility">Accessibility</a><a href="#examples">Examples</a></nav>',
 "background:#fff;border-left:2px solid #e5e1ed;border-radius:0;max-width:245px;","Docs,Contents","Maintain a real document order and clear active anchor."],
 ["nav-user-menu","User menu","A concise account menu with grouped destinations.",
 '<div class="user-panel"><div class="user-row"><span class="avatar">AR</span><div><strong>Alex Rivera</strong><small>alex@example.com</small></div></div><a href="#profile">◉ My profile</a><a href="#billing">▣ Billing</a><a href="#help">? Help center</a><hr/><button type="button">↪ Sign out</button></div>',
 "background:#fff;border:1px solid #e6e3ed;border-radius:13px;max-width:285px;","Profile,Menu","Prevent sign-out from being accidentally triggered."],
 ["nav-category-grid","Category navigation","A compact grid of distinct content destinations.",
 '<nav class="category" aria-label="Explore categories"><a href="#buttons"><b>◈</b> Buttons</a><a href="#forms"><b>▣</b> Forms</a><a href="#layouts"><b>▤</b> Layouts</a><a href="#motion"><b>✦</b> Motion</a></nav>',
 "border:0;background:transparent;","Categories,Explore","Group related destinations and avoid similar labels."],
 ["nav-progress-top","Header step navigation","Progressive header for a multi-step journey.",
 '<nav class="progress-nav" aria-label="Setup steps"><span class="checked">✓ Account</span><span class="checked">✓ Team</span><span class="now">3 Preferences</span><span>4 Done</span></nav>',
 "background:#fff;border-bottom:2px solid #e6e1f2;border-radius:0;","Progress,Wizard","Indicate completed, current and upcoming states in words."]
];
const nav:UIRecipe[]=navSpecs.map(([id,title,description,body,look,tags,use])=>{
  const c=".xr-"+id,p=c+" ";
  const css=c+"{display:block;width:min(100%,390px);padding:12px;font:12px/1.5 system-ui;color:#302a46;"+look+"}"+
  p+"nav{display:flex;align-items:center;gap:7px;flex-wrap:wrap}"+
  p+"a,"+p+"button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;border-radius:9px;border:0;background:transparent;color:inherit;text-decoration:none;padding:8px 11px;font-size:11px;font-weight:700;cursor:pointer}"+
  p+"a[aria-current=page],"+p+"button[aria-pressed=true]{background:#ece8ff;color:#5e4bd2}"+
  p+"a:focus-visible,"+p+"button:focus-visible{outline:3px solid #bdb4ff;outline-offset:2px}"+
  p+".brand{font-weight:850;letter-spacing:-.5px;margin-right:auto;color:#4c3e91}"+
  p+".brand ~ button{background:#6155e9;color:white}"+
  p+"nav:has(a>b) a{display:grid;gap:4px;justify-items:center;min-width:55px;font-size:10px}"+
  p+"nav:has(a>b) a b{font-size:22px;line-height:1.1}"+
  p+"nav:has(span small) span{display:grid;place-items:center;gap:3px;border-radius:50%;width:28px;height:28px;background:#e4e1ef;font-weight:800}"+
  p+"nav:has(span small) small{position:absolute;transform:translateY(30px);font-size:9px;white-space:nowrap;color:#776c87}"+
  p+"nav:has(span small){padding:9px 17px 33px;gap:7px;justify-content:center}"+
  p+"nav:has(span small) i{flex:1;height:2px;background:#e7e3f0}"+
  p+"nav .done{background:#d9f4e3!important;color:#168457}"+p+"nav .active{background:#6457e7!important;color:#fff}"+
  p+".navtab{display:flex;align-items:center;gap:2px}"+p+".navtab button[aria-pressed=true]{background:#fff;box-shadow:0 1px 5px #37295b19;color:#5145ba}"+
  p+"nav:has(strong){display:grid;gap:4px}"+p+"nav:has(strong) strong{font-size:10px;letter-spacing:1px;padding:10px 12px 17px;color:#cfc7ef}"+
  p+"nav:has(strong) a{justify-content:flex-start;color:#dbd4ed}"+p+"nav:has(strong) a[aria-current=page]{background:#4c426a;color:#fff}"+
  p+".command-search{display:flex;gap:8px;align-items:center;border-bottom:1px solid #ece8f2;padding:10px;color:#78708a}"+
  p+".command-search span{flex:1}"+p+".command-search kbd{font-size:9px;background:#f0eef5;padding:4px;border-radius:4px}"+
  p+".command-item{display:flex;justify-content:space-between;padding:10px;border-radius:7px}"+
  p+".command-item:nth-child(2){background:#f1eeff;color:#5949be}"+p+".command-item small{color:#938ba6}"+
  p+".outline{display:grid;gap:3px}"+p+".outline strong{font-size:9px;color:#817c8f;padding:8px 10px}"+
  p+".outline a{justify-content:flex-start;border-radius:0;padding:7px 10px}"+
  p+".outline a[aria-current=page]{border-left:3px solid #6155da;margin-left:-14px;padding-left:21px;background:transparent}"+
  p+".user-panel{display:grid;gap:3px}"+p+".user-panel a{justify-content:flex-start}"+
  p+".user-panel hr{border:0;border-top:1px solid #eae7f0;width:100%}"+
  p+".user-panel .user-row{display:flex;gap:9px;padding:6px 2px 11px;align-items:center}"+
  p+".user-panel .user-row strong,"+p+".user-panel .user-row small{display:block}"+p+".user-panel .user-row small{color:#9992a2;font-size:9px}"+
  p+".avatar{width:35px;height:35px;border-radius:50%;background:#e5e0ff;display:grid;place-items:center;color:#5b4bb3;font-weight:800}"+
  p+".category{display:grid;grid-template-columns:1fr 1fr;gap:7px}"+p+".category a{display:flex;justify-content:flex-start;gap:9px;border:1px solid #e7e3ef;background:white}"+
  p+".category b{font-size:19px;color:#6b5add}"+
  p+".progress-nav{display:flex;flex-wrap:wrap;gap:12px;font-weight:700}"+p+".progress-nav span{color:#9993a4}"+
  p+".progress-nav span.checked{color:#1b8a5d}"+p+".progress-nav span.now{color:#5e50d0}";
  return {id,title,description,category:"Navigation",kind:"Component",tags:tags.split(","),markup:'<div class="xr-'+id+'">'+body+"</div>",css,
  ux:{use:use||"Help people move through an information hierarchy.",reason:"Clear navigation reduces the cost of finding features and returning to known locations.",accessibility:"Use nav landmarks with descriptive labels, aria-current or state where applicable, and predictable keyboard focus.",avoid:"Avoid hiding frequently used destinations behind unfamiliar gestures."}};
});

const patternSpecs:Spec[]=[
 ["pattern-faq","FAQ accordion","Native accessible disclosure for frequently asked questions.",
 '<div class="title"><h3>Frequently asked questions</h3><span>HELP</span></div><details open><summary>Can I customize these components?</summary><p>Yes. Copy the source and adapt the visual tokens to your product.</p></details><details><summary>Do I need a paid account?</summary><p>No. Browse the initial gallery freely.</p></details><details><summary>Are the snippets production ready?</summary><p>These are visual starting points. Connect your own behavior and data.</p></details>',
 "background:#fff;","FAQ,Disclosure","Use details and summary for simple independent disclosure."],
 ["pattern-data-table","Compact data table","A responsive table presenting a few records and statuses.",
 '<div class="title"><h3>Recent orders</h3><span>3 RESULTS</span></div><div class="table-wrap"><table><caption>Orders this week</caption><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody><tr><td>#1284</td><td>Alex M.</td><td>$249</td><td><b>Paid</b></td></tr><tr><td>#1283</td><td>Jordan P.</td><td>$139</td><td><b>Paid</b></td></tr><tr><td>#1282</td><td>Taylor S.</td><td>$89</td><td><b class="pending">Pending</b></td></tr></tbody></table></div>',
 "background:#fff;","Table,Dashboard","Data tables require scoped headers, captions and responsive overflow."],
 ["pattern-timeline","Activity timeline","Chronological activity feed showing changes over time.",
 '<div class="title"><h3>Project timeline</h3><span>LAST 7 DAYS</span></div><ol class="timeline"><li><b>Design approved</b><p>Today · 9:42 AM</p></li><li><b>New feedback added</b><p>Yesterday · 4:18 PM</p></li><li><b>Review requested</b><p>Monday · 11:20 AM</p></li></ol>',
 "background:#fff;","Timeline,Activity","Present time in a consistent format; avoid confusing chronology."],
 ["pattern-kanban","Mini Kanban board","Three simple lanes communicating the state of work.",
 '<div class="title"><h3>Sprint board</h3><span>4 TASKS</span></div><div class="kanban"><section><h4>To do · 2</h4><article>Design handoff</article><article>Write docs</article></section><section><h4>Doing · 1</h4><article>Settings UI</article></section><section><h4>Done · 1</h4><article>Color tokens ✓</article></section></div>',
 "background:#fff;","Kanban,Projects","Keep lane labels meaningful and offer non-drag alternatives."],
 ["pattern-filter-panel","Filter panel","A clear set of filters using real form controls.",
 '<div class="title"><h3>Filter results</h3><span>CLEAR ALL</span></div><fieldset><legend>Status</legend><label><input type="checkbox" checked /> Active</label><label><input type="checkbox" /> Archived</label></fieldset><fieldset><legend>Priority</legend><label><input type="radio" name="xr-priority" checked /> Any</label><label><input type="radio" name="xr-priority" /> High</label></fieldset>',
 "background:#fff;max-width:250px;","Filters,Form","Make filters reversible and clearly label their effects."],
 ["pattern-chat","Customer conversation","A compact conversation preview with readable roles.",
 '<div class="title"><h3>Support conversation</h3><span>● ONLINE</span></div><div class="chat"><p class="other">Hello! How can I help today?</p><p class="mine">I would like to update my account.</p><p class="other">Sure, I can guide you.</p></div><div class="chat-input"><input type="text" aria-label="Draft message" placeholder="Type a message…"/><button type="button">➤</button></div>',
 "background:#fff;max-width:315px;","Chat,Support","Differentiate roles with position and text, not color alone."],
 ["pattern-inbox","Inbox conversation list","Multi-item inbox with context and unread indicators.",
 '<div class="title"><h3>Shared inbox</h3><span>2 UNREAD</span></div><div class="contact"><span class="circle">AK</span><div><b>Alex Kim</b><small>Can you send an update?</small></div><em>2m</em></div><div class="contact"><span class="circle warm">SD</span><div><b>Sam Davis</b><small>Thanks for your help!</small></div><em>1h</em></div><div class="contact"><span class="circle mint">JP</span><div><b>Jamie Park</b><small>Issue resolved ✓</small></div><em>1d</em></div>',
 "background:#fff;max-width:315px;","Inbox,Messages","Surface status, sender, recency and message preview clearly."],
 ["pattern-checkout-summary","Checkout summary","An order summary that pairs line items with the total.",
 '<div class="title"><h3>Your order</h3><span>2 ITEMS</span></div><div class="line"><span>Studio headphones</span><b>$149.00</b></div><div class="line"><span>Wireless charger</span><b>$29.00</b></div><div class="line"><span>Delivery</span><b>Free</b></div><div class="line total"><strong>Total</strong><strong>$178.00</strong></div><button type="button">Checkout securely →</button>',
 "background:#fff;max-width:315px;","Checkout,Commerce","Reveal taxes and delivery before payment."],
 ["pattern-pricing-compare","Plan comparison","A two-column plan comparison that scales to mobile.",
 '<div class="title"><h3>Choose your workspace</h3><span>MONTHLY</span></div><div class="compare"><div><small>STARTER</small><h3>$0</h3><p>Individual projects</p><button type="button">Start free</button></div><div class="highlight"><small>PRO</small><h3>$24</h3><p>For growing teams</p><button type="button">Choose Pro</button></div></div>',
 "background:#fff;","Pricing,Compare","Make tiers directly comparable and state billing periods."],
 ["pattern-onboarding-steps","Onboarding steps","A clear first-run setup checklist.",
 '<div class="title"><h3>Set up your workspace</h3><span>75% COMPLETE</span></div><div class="line"><span>✓ Create account</span><b>Done</b></div><div class="line"><span>✓ Create project</span><b>Done</b></div><div class="line"><span>✓ Customize theme</span><b>Done</b></div><div class="line"><span>○ Invite teammate</span><b>Next</b></div>',
 "background:#fff;max-width:315px;","Onboarding,Checklist","Allow people to skip optional onboarding steps."],
 ["pattern-upload-zone","Dropzone with picker","Upload affordance with native file input and explicit constraints.",
 '<div class="title"><h3>Upload assets</h3><span>FILES</span></div><label class="upload"><b>⇧</b><strong>Choose files</strong><small>PNG, JPG or SVG files</small><input type="file" multiple accept=".png,.jpg,.jpeg,.svg"/></label>',
 "background:#fff;max-width:315px;","Upload,Files","A drag and drop zone still needs a keyboard file-picker fallback."],
 ["pattern-activity-feed","Team activity feed","Attributed activity grouped into concise rows.",
 '<div class="title"><h3>Recent activity</h3><span>TODAY</span></div><div class="contact"><span class="circle">AR</span><div><b>Alex approved the design</b><small>09:41 · Project Nova</small></div></div><div class="contact"><span class="circle warm">MJ</span><div><b>Morgan assigned a task</b><small>08:20 · Dashboard sprint</small></div></div>',
 "background:#fff;max-width:320px;","Activity,Team","Preserve actor and action context."],
 ["pattern-calendar","Calendar month","Small calendar grid with a clear highlighted date.",
 '<div class="title"><h3>December 2026</h3><span>‹ &nbsp; ›</span></div><div class="calendar"><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span class="selected">5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span></div>',
 "background:#fff;max-width:285px;","Calendar,Date","Actual date pickers need locale-aware semantics and arrow-key support."],
 ["pattern-search-results","Search result list","Search matches with title, section and useful metadata.",
 '<div class="title"><h3>Search results</h3><span>3 MATCHES</span></div><div class="result"><strong>Buttons</strong><p>UI Components → Actions</p></div><div class="result"><strong>Accessible forms</strong><p>UX Handbook → Inputs</p></div><div class="result"><strong>Design tokens</strong><p>Foundations → Colors</p></div>',
 "background:#fff;max-width:310px;","Search,Results","Show enough context for users to predict a result destination."],
 ["pattern-comment-thread","Comment thread","Attributed conversation with a reply affordance.",
 '<div class="title"><h3>Discussion</h3><span>2 REPLIES</span></div><div class="contact"><span class="circle">LT</span><div><b>Lee Thompson</b><small>Let’s refine the spacing on mobile.</small></div></div><div class="contact nested"><span class="circle warm">RS</span><div><b>Riley Stone</b><small>Done! Pushed an update.</small></div></div><button type="button">Reply to thread →</button>',
 "background:#fff;max-width:325px;","Comments,Thread","Nest replies only enough to convey structure without overflow."],
 ["pattern-settings","Settings switch list","A readable preferences list using native toggles.",
 '<div class="title"><h3>Preferences</h3><span>PERSONAL</span></div><label class="setting"><span><b>Product updates</b><small>Major feature announcements</small></span><input type="checkbox" role="switch" checked /></label><label class="setting"><span><b>Weekly summary</b><small>A digest every Monday</small></span><input type="checkbox" role="switch" /></label>',
 "background:#fff;max-width:335px;","Settings,Preferences","Avoid mixing immediate switches with submit-to-save forms."],
 ["pattern-feedback-form","Feedback collection","An understandable short feedback form.",
 '<div class="title"><h3>How was your experience?</h3><span>FEEDBACK</span></div><form><label for="xr-rating">Overall impression</label><select id="xr-rating"><option>Great</option><option>Good</option><option>Needs improvement</option></select><label for="xr-comment">What could be better?</label><textarea id="xr-comment" rows="2" placeholder="Share your thoughts"></textarea><button type="submit">Send feedback</button></form>',
 "background:#fff;max-width:325px;","Form,Feedback","Do not require irrelevant personal details."],
 ["pattern-search-no-results","No-results recovery","An empty search state that provides specific recovery.",
 '<div class="empty-icon">⌕</div><h3>No components found</h3><p>Try a broader keyword or clear your active filters.</p><button type="button">Clear filters →</button>',
 "background:#fff;max-width:300px;text-align:center;","Empty state,Search","Users need a clear way out of empty results."],
 ["pattern-file-list","File manager list","File rows with type, date and actions.",
 '<div class="title"><h3>Shared files</h3><span>3 FILES</span></div><div class="file-row"><span>▤</span><div><b>Design brief.pdf</b><small>PDF · 2.4 MB</small></div><em>↗</em></div><div class="file-row"><span>▧</span><div><b>Wireframes.fig</b><small>Figma · 1.2 MB</small></div><em>↗</em></div><div class="file-row"><span>▣</span><div><b>Assets.zip</b><small>Archive · 8.2 MB</small></div><em>↗</em></div>',
 "background:#fff;max-width:320px;","Files,Manager","Make file types and sizes easy to distinguish."],
 ["pattern-mobile-menu","Mobile menu panel","A compact menu that fits small touch screens.",
 '<div class="title"><h3>Browse workspace</h3><span>MENU</span></div><nav aria-label="Demo mobile menu"><a href="#home">⌂ &nbsp; Home <span>→</span></a><a href="#library">◈ &nbsp; Library <span>→</span></a><a href="#settings">⚙ &nbsp; Settings <span>→</span></a></nav>',
 "background:#fff;max-width:290px;","Mobile,Navigation","Avoid icon-only menus without readable labels."],
 ["pattern-chart-legend","Chart and legend","A simple bar chart with a visible categorical legend.",
 '<div class="title"><h3>Weekly activity</h3><span>7 DAYS</span></div><div class="bar-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="legend"><span>● Work completed</span><span>Mon — Sun</span></div>',
 "background:#fff;max-width:315px;","Chart,Analytics","Provide table alternatives for important data."],
 ["pattern-review-score","Rating summary","Numerical rating paired with a visual distribution.",
 '<div class="title"><h3>Customer satisfaction</h3><span>112 REVIEWS</span></div><div class="rating"><b>4.8</b><div>★★★★★<small>Out of 5 stars</small></div></div><div class="line"><span>5 stars</span><span class="mini-track"><i></i></span><b>92</b></div><div class="line"><span>4 stars</span><span class="mini-track"><i></i></span><b>14</b></div>',
 "background:#fff;max-width:300px;","Rating,Reviews","Pair stars with a text rating."],
 ["pattern-notification-center","Notification center","Recent notifications with specific action context.",
 '<div class="title"><h3>Notifications</h3><span>MARK READ</span></div><div class="contact"><span class="circle">✦</span><div><b>New comment</b><small>Alex commented on Dashboard UI</small></div></div><div class="contact"><span class="circle mint">✓</span><div><b>Export complete</b><small>Your file is ready to download.</small></div></div>',
 "background:#fff;max-width:315px;","Notifications,Activity","Treat new, read and actionable states differently."],
 ["pattern-access-control","Permission matrix","Human-readable access rights for a small team.",
 '<div class="title"><h3>Workspace access</h3><span>PERMISSIONS</span></div><div class="line"><span>Admins</span><b>Full access</b></div><div class="line"><span>Editors</span><b>Edit content</b></div><div class="line"><span>Viewers</span><b>Read only</b></div><button type="button">Manage roles →</button>',
 "background:#fff;max-width:315px;","Permissions,Admin","Explain privilege boundaries in plain terms."]
];

const patterns:UIRecipe[]=patternSpecs.map(([id,title,description,body,look,tags,use])=>{
 const c=".xr-"+id,p=c+" ";
 const css=c+"{width:min(100%,420px);border:1px solid #e9e5ef;border-radius:16px;padding:16px;color:#2d2942;box-shadow:0 7px 20px #2523450a;font:11px/1.6 system-ui;"+look+"}"+
 p+".title{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:13px}"+
 p+"h3{font-size:13px;letter-spacing:-.2px;line-height:1.4;margin:0}"+p+".title>span{font-size:8px;font-weight:800;color:#6856b6;letter-spacing:.8px;white-space:nowrap}"+
 p+"p{color:#787184;margin:6px 0;font-size:10px;line-height:1.6}"+
 p+"details{border-top:1px solid #eeebf3;padding:11px 0}"+
 p+"summary{font-weight:700;cursor:pointer;list-style-position:outside;padding-left:3px}"+
 p+".table-wrap{max-width:100%;overflow:auto}"+p+"table{border-collapse:collapse;width:100%;min-width:290px;text-align:left;font-size:10px}"+
 p+"caption{font-size:0;height:0;overflow:hidden}"+p+"td,"+p+"th{padding:9px 6px;border-bottom:1px solid #eeebf2}"+p+"th{font-weight:800;color:#68617a}"+
 p+"td b{font-size:9px;color:#197c54;background:#e0f5e9;padding:5px;border-radius:5px}"+p+"td b.pending{color:#94651e;background:#fff2d7}"+
 p+".timeline{list-style:none;padding:0 0 0 13px;border-left:2px solid #e0d9ff;margin:4px 0 0}"+
 p+".timeline li{position:relative;padding:0 0 13px 14px}"+p+".timeline li:before{position:absolute;content:'';background:#7764dd;width:8px;height:8px;border-radius:50%;left:-18px;top:5px}"+
 p+".timeline p{margin:3px 0}"+
 p+".kanban{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}"+
 p+".kanban section{min-width:0;background:#f5f3f9;border-radius:8px;padding:8px 6px}"+
 p+".kanban h4{font-size:9px;margin:0 0 9px;color:#635e77;white-space:nowrap}"+
 p+".kanban article{background:white;border:1px solid #e6e3ed;border-radius:6px;padding:7px;margin-bottom:6px;font-size:9px;line-height:1.35}"+
 p+"fieldset{border:0;padding:0;margin:8px 0}"+p+"legend{font-weight:800}"+
 p+"fieldset label{display:flex;align-items:center;gap:7px;margin:5px 0}"+
 p+"input[type=checkbox],"+p+"input[type=radio]{accent-color:#6255e2}"+
 p+".chat{display:grid;gap:9px}"+p+".chat p{max-width:80%;margin:0;padding:8px 11px;border-radius:11px;background:#f1eff7;color:#413c52}"+
 p+".chat p.mine{justify-self:end;background:#6859e8;color:white;border-bottom-right-radius:3px}"+
 p+".chat p.other{justify-self:start;border-bottom-left-radius:3px}"+
 p+".chat-input{display:flex;gap:5px;margin-top:12px}"+
 p+".chat-input input{flex:1;min-width:0;border-radius:8px;border:1px solid #e0dcec;padding:9px}"+
 p+"button{border:0;background:#6557e5;color:white;padding:9px 11px;min-height:38px;border-radius:9px;font:700 10px system-ui;cursor:pointer}"+
 p+"button:focus-visible,"+p+"a:focus-visible,"+p+"input:focus-visible{outline:3px solid #b7adff;outline-offset:2px}"+
 p+".contact{display:flex;align-items:center;gap:9px;padding:10px 0;border-top:1px solid #efecf4}"+
 p+".contact .circle{width:31px;height:31px;flex:none;border-radius:50%;background:#e6defb;color:#58499e;display:grid;place-items:center;font-size:10px;font-weight:800}"+
 p+".circle.warm{background:#fbe8de;color:#b97150}"+p+".circle.mint{background:#dff6eb;color:#318c64}"+
 p+".contact div{min-width:0;flex:1}"+p+".contact b,"+p+".contact small{display:block}"+p+".contact small{font-size:9px;color:#877f93;margin-top:3px}"+p+".contact em{font-size:9px;color:#9690a3;font-style:normal}"+
 p+".line{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #eeeaf2}"+
 p+".line strong{font-size:13px}"+p+".total{border-top:2px solid #e5e0ef;margin-top:5px}"+
 p+":not(.title) > button{width:100%;margin-top:13px}"+
 p+".compare{display:grid;grid-template-columns:1fr 1fr;gap:7px}"+p+".compare>div{min-width:0;background:#f7f5fc;border:1px solid #e5e1f0;padding:11px;border-radius:9px}"+
 p+".compare>div.highlight{border-color:#7567ed;background:#f0edff}"+p+".compare h3{font-size:19px;margin:10px 0 5px}"+
 p+".compare small{color:#7b6fc0;letter-spacing:1px;font-size:9px}"+p+".compare p{min-height:29px}"+
 p+".compare button{width:100%;margin-top:6px}"+
 p+".upload{display:flex;flex-direction:column;align-items:center;gap:5px;border:1.5px dashed #b9b0e7;border-radius:11px;padding:18px;background:#f9f7ff;cursor:pointer}"+
 p+".upload>b{font-size:27px;color:#6757ce}"+p+".upload small{color:#8b859b}"+
 p+".upload input{font-size:9px;max-width:100%;margin-top:9px}"+
 p+".calendar{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}"+
 p+".calendar b{font-size:9px;color:#80788d;margin-bottom:6px}"+
 p+".calendar span{display:grid;place-items:center;height:30px;border-radius:7px;font-weight:700}"+
 p+".calendar span.selected{color:white;background:#6657e5}"+
 p+".result{border-top:1px solid #ede9f2;padding:10px 0}"+p+".result p{margin:3px 0 0}"+
 p+".nested{margin-left:24px}"+
 p+".setting{display:flex;justify-content:space-between;align-items:center;gap:18px;padding:12px 0;border-top:1px solid #efedf3}"+
 p+".setting span b,"+p+".setting span small{display:block}"+p+".setting span small{font-size:9px;color:#918a9c;margin-top:2px}"+
 p+".setting input{width:19px;height:19px;accent-color:#6557e5;flex:none}"+
 p+"form{display:grid;gap:7px}"+p+"form label{font-size:10px;font-weight:800}"+
 p+"form select,"+p+"form textarea{width:100%;min-height:35px;border:1px solid #dcd7e8;border-radius:7px;padding:8px;box-sizing:border-box;font:11px system-ui;background:white;color:#333}"+
 p+".empty-icon{width:50px;height:50px;border-radius:13px;background:#f0ecff;display:grid;place-items:center;margin:0 auto 10px;color:#6557d7;font-size:27px}"+
 p+".file-row{display:flex;gap:10px;align-items:center;border-top:1px solid #efecf4;padding:10px 0}"+
 p+".file-row>span{width:30px;height:30px;display:grid;place-items:center;background:#f0edff;color:#6857d1;border-radius:8px;font-size:18px}"+
 p+".file-row div{flex:1}"+p+".file-row b,"+p+".file-row small{display:block}"+p+".file-row small{color:#aaa1b1;font-size:9px}"+
 p+".file-row em{font-style:normal;color:#7d6fc1}"+
 p+"nav{display:grid;gap:3px}"+p+"nav a{display:flex;justify-content:space-between;padding:11px;border-radius:7px;color:#51495b;text-decoration:none;background:#f8f7fa}"+
 p+".bar-chart{height:95px;display:flex;align-items:flex-end;gap:7px}"+
 p+".bar-chart i{flex:1;height:35%;background:#9d92ee;border-radius:5px 5px 0 0}"+
 p+".bar-chart i:nth-child(2),"+p+".bar-chart i:nth-child(7){height:60%}"+
 p+".bar-chart i:nth-child(3),"+p+".bar-chart i:nth-child(5){height:82%}"+
 p+".bar-chart i:nth-child(4){height:100%}"+
 p+".legend{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#7c748a;font-size:9px;margin-top:10px}"+
 p+".rating{display:flex;align-items:center;gap:12px}"+p+".rating b{font-size:36px;letter-spacing:-1px}"+
 p+".rating>div{color:#e1a24d;font-size:13px}"+p+".rating small{display:block;font-size:9px;color:#898398}"+
 p+".mini-track{flex:1;height:6px;background:#eeebf2;border-radius:6px;overflow:hidden}"+p+".mini-track i{display:block;background:#f3bd65;width:77%;height:100%}"+
 p+".line:nth-last-child(1) .mini-track i{width:23%}";
 return {id,title,description,category:"Patterns",kind:"Pattern",tags:tags.split(","),markup:'<section class="xr-'+id+'">'+body+"</section>",css,
 ux:{use:use||"Organize related content and interactions into a predictable task flow.",reason:"Good patterns combine structure, content and behavior; decorative polish is secondary.",accessibility:"Use semantic groups, labels, keyboard behavior and responsive overflow; complex data and widgets may require richer application logic.",avoid:"Do not mistake a visual demonstration for implemented business rules or real data."}};
});
export const navigationAndPatternRecipes:UIRecipe[]=[...nav,...patterns];
