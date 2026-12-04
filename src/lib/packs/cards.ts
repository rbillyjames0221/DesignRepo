import type { UIRecipe } from "../expansion-types";

type CardSpec=[string,string,string,string,string,string,string,string?];
const cardSpecs:CardSpec[]=[
 ["card-profile","Creator profile","Profile","A public profile card with clear identity and one follow action.",
 '<div class="avatar">AC</div><h3>Alex Carter <span>✦</span></h3><p>Product designer building delightful things for the internet.</p><div class="facts"><span><b>12.4k</b> Followers</span><span><b>238</b> Posts</span></div><button type="button">Follow creator →</button>',
 "background:#fff;max-width:285px;text-align:center;","Profile,Social",
 "Identity-first display with a well-labeled primary follow action."],
 ["card-project","Project snapshot","Dashboard","Keep project progress and next steps in one compact surface.",
 '<div class="top"><span class="icon">✳</span><span class="tag">In progress</span></div><h3>Website refresh</h3><p>Landing page • Design team</p><div class="row"><strong>72% complete</strong><small>14 / 20 tasks</small></div><div class="track"><i></i></div><div class="bottom">Next milestone <b>Dec 18 ↗</b></div>',
 "background:#fff;max-width:310px;","Project,Progress",
 "Progress and next milestone are immediately visible."],
 ["card-analytics","Analytics growth","Dashboard","Highlight one metric, its trend and context.",
 '<div class="top"><span class="eyebrow">TOTAL VISITS</span><span class="icon">↗</span></div><h3 class="number">128,430</h3><p><b class="good">↑ 24.8%</b> from last period</p><div class="chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
 "background:#fff;max-width:285px;","Analytics,Metric",
 "Include the comparison period; avoid unsupported positive trends."],
 ["card-product","Product showcase","Ecommerce","A product card with visual interest and a direct purchase action.",
 '<div class="picture"><div class="orb"></div><span>NEW ARRIVAL</span></div><div class="row"><h3>Studio headphones</h3><strong>$149</strong></div><p>Wireless • Noise cancelling</p><button type="button">Add to bag <span>＋</span></button>',
 "background:#fff;max-width:280px;padding:9px 9px 15px;","Product,Ecommerce",
 "Surface product name and price before the add-to-cart action."],
 ["card-testimonial","Testimonial quote","Marketing","A readable customer quote with attributed identity.",
 '<div class="stars">★★★★★</div><p class="quote">“Our team finally has a place where great design decisions are easy to find.”</p><div class="person"><span class="avatar">JK</span><div><strong>Jordan Kim</strong><small>Product Lead, Northstar</small></div></div>',
 "background:#fffdfb;max-width:300px;","Quote,Social proof",
 "Attribute each quote accurately and avoid fabricated endorsements in live products."],
 ["card-plan","Plan summary","Dashboard","Show plan limits and utilization without a dense table.",
 '<div class="top"><span class="tag">TEAM PLAN</span><span class="icon">↗</span></div><h3>Workspace Pro</h3><p>Your plan renews on Jan 1.</p><div class="row"><b>Storage</b><span>64 / 100 GB</span></div><div class="track"><i></i></div><div class="bottom">Manage subscription <span>→</span></div>',
 "background:#fff;max-width:300px;","Billing,Account",
 "Place renewal and usage near the plan's name."],
 ["card-event","Event invitation","Events","A focused event card with a readable date and event details.",
 '<div class="event-date"><b>18</b><span>DEC</span></div><div><span class="eyebrow">DESIGN COMMUNITY</span><h3>Design Systems Summit</h3><p>6:00 PM · Online workshop</p><button type="button">Reserve my seat →</button></div>',
 "display:flex;gap:17px;align-items:center;background:#fff;max-width:370px;","Event,Booking",
 "Make time, timezone and place unmistakable."],
 ["card-team","Team member","Profile","Lightweight member card for an organization directory.",
 '<div class="row"><span class="avatar">MR</span><span class="status">● Available</span></div><h3>Morgan Rivera</h3><p>Senior Product Engineer</p><div class="bottom">Product Experience <span>↗</span></div>',
 "background:#fff;max-width:290px;","Directory,Team",
 "Put role and availability adjacent to identity."],
 ["card-social","Social update","Social","A compact social post with author, update, and engagement.",
 '<div class="person"><span class="avatar">ED</span><div><strong>Emma Davis</strong><small>2 hours ago</small></div><span class="more">•••</span></div><p class="quote">Just shipped our new design library! Here is to smoother collaboration ✨</p><div class="bottom"><span>♡  248 likes</span><span>◌  18 replies</span></div>',
 "background:#fff;max-width:300px;","Social,Feed",
 "Keep author and relative time discoverable; use clear actions."],
 ["card-article","Editorial article","Editorial","Article card with image treatment and scannable metadata.",
 '<div class="picture editorial"><span>✦</span></div><span class="eyebrow">PRODUCT DESIGN · 6 MIN</span><h3>Good interfaces are quiet by nature.</h3><p>Learning when to do less makes room for what matters.</p><div class="bottom">Read article <span>↗</span></div>',
 "background:#fff;max-width:290px;padding:9px 9px 16px;","Blog,Editorial",
 "Balance a meaningful title, reading metadata, and clear navigation."],
 ["card-security","Security notice","Account","A warning with context and next steps rather than fear.",
 '<div class="row"><span class="icon">⚿</span><span class="tag warning">Recommended</span></div><h3>Protect your account</h3><p>Enable two-step verification to keep your workspace secure.</p><button type="button">Set up 2FA →</button>',
 "background:#fff;max-width:290px;","Security,Notice",
 "Explain the benefit of a security action in plain language."],
 ["card-checklist","Task checklist","Productivity","A small checklist with native checkboxes and descriptive tasks.",
 '<div class="top"><h3>Launch checklist</h3><span class="tag">2 of 3</span></div><label class="task"><input type="checkbox" checked /> Define design tokens</label><label class="task"><input type="checkbox" checked /> Build base components</label><label class="task"><input type="checkbox" /> Test on mobile</label>',
 "background:#fff;max-width:295px;","Checklist,Tasks",
 "Use actual checkbox controls when multiple tasks may be selected."],
 ["card-announcement","Gradient announcement","Marketing","A visually prominent notice for an exceptional update.",
 '<span class="eyebrow">✦ NEW IN DESIGNREPO</span><h3>Make something wonderful.</h3><p>Discover fresh UI patterns designed to spark better products.</p><button type="button">Explore update ↗</button>',
 "background:linear-gradient(130deg,#5342c9,#8270ed);color:white;max-width:305px;border:0;","Announcement,Gradient",
 "Reserve high-emphasis announcements for moments that matter."],
 ["card-glass-plus","Frosted feature","Marketing","Layer a translucent surface over a calm gradient.",
 '<span class="tag">✳ DESIGN NOTES</span><h3>Make clarity your superpower.</h3><p>Build products people understand the first time.</p><div class="bottom">The field guide <span>↗</span></div>',
 "background:linear-gradient(125deg,#eae7ff,#d9f5ec);border:1px solid #fff;box-shadow:0 15px 32px #745bb321;max-width:300px;","Glass,Surface",
 "Use a stable fallback and check contrast over translucent surfaces."],
 ["card-feature","Feature highlight","Marketing","Lead with a distinctive icon and one concise outcome.",
 '<span class="big-icon">✧</span><h3>Effortless collaboration</h3><p>Give every teammate the context they need to move faster.</p><div class="bottom">See features <span>↗</span></div>',
 "background:#fff;max-width:280px;","Feature,Marketing",
 "Feature copy should explain user benefit, not just implementation detail."],
 ["card-gallery","Gallery mosaic","Visual","An image-inspired composition using CSS-only decorative shapes.",
 '<div class="mosaic"><span>◐</span><span>✳</span><span>◆</span></div><div class="row"><h3>Color studies</h3><span>↗</span></div><p>8 explorations · Updated today</p>',
 "background:#fff;max-width:290px;","Gallery,Portfolio",
 "Keep meaningful captions separate from decorative media."],
 ["card-pricing","Compact pricing","Marketing","A simple pricing card with one clear plan.",
 '<span class="tag">MOST POPULAR</span><h3>Studio</h3><p>For growing teams</p><div class="cost">$24<span>/mo</span></div><div class="line">✓ Unlimited projects</div><div class="line">✓ Shared libraries</div><div class="line">✓ Team permissions</div><button type="button">Choose Studio →</button>',
 "background:#fff;max-width:280px;border:2px solid #b5a9ff;","Pricing,SaaS",
 "Explicit billing units and a clear feature list help comparison."],
 ["card-invoice","Invoice summary","Business","Compact billing summary with a receipt-like visual hierarchy.",
 '<div class="row"><span class="eyebrow">INVOICE #0291</span><span class="tag">Paid</span></div><h3>$1,240.00</h3><p>Payment received · Dec 4, 2026</p><hr/><div class="row"><span>Design subscription</span><strong>$1,240</strong></div><div class="bottom">View receipt <span>↗</span></div>',
 "background:#fff;max-width:300px;","Invoice,Finance",
 "Keep amount, paid status, date and receipt reference together."],
 ["card-digest","Notification digest","Productivity","Summarize multiple activity items without noisy repetition.",
 '<div class="row"><h3>Activity today</h3><span class="tag">3 new</span></div><div class="news"><span>✦</span><p><strong>Design approved</strong><small>12 minutes ago</small></p></div><div class="news"><span>✓</span><p><strong>Task completed</strong><small>1 hour ago</small></p></div><div class="news"><span>↗</span><p><strong>Project shared</strong><small>Yesterday</small></p></div>',
 "background:#fff;max-width:300px;","Activity,Notifications",
 "Group events by recency; avoid repeating notifications on every visit."],
 ["card-achievement","Achievement unlocked","Gamification","A rare celebratory moment with meaningful success feedback.",
 '<div class="big-icon gold">★</div><span class="eyebrow">MILESTONE REACHED</span><h3>Creative streak!</h3><p>You have contributed for 7 days in a row.</p><div class="bottom">View achievements <span>↗</span></div>',
 "text-align:center;background:#fffbf2;max-width:290px;","Achievement,Feedback",
 "Use celebration sparingly, not for routine button interactions."],
 ["card-review","Verified review","Ecommerce","Trust-oriented review with a clear rating and verified label.",
 '<div class="row"><span class="stars">★★★★★</span><span class="tag">Verified buyer</span></div><h3>Excellent sound quality</h3><p>“Lightweight, comfortable and just what I needed for work.”</p><div class="person"><span class="avatar">TD</span><div><strong>Taylor D.</strong><small>Dec 2, 2026</small></div></div>',
 "background:#fff;max-width:300px;","Rating,Review",
 "Only display verified claims when substantiated."],
 ["card-server","Service health","Dashboard","Service status with plain-language uptime and incident details.",
 '<div class="row"><h3>API Gateway</h3><span class="status">● Healthy</span></div><p>Current region · Asia Pacific</p><div class="row"><strong class="number">99.98%</strong><small>30-day uptime</small></div><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
 "background:#fff;max-width:310px;","Status,DevOps",
 "Explicitly label the measurement window and state."],
 ["card-learning","Course preview","Education","A learning card with progress and the next lesson.",
 '<div class="picture course"><span>✳</span><small>DESIGN SCHOOL</small></div><h3>UI Foundations</h3><p>24 lessons · Beginner-friendly</p><div class="row"><strong>Lesson 8 of 24</strong><small>34%</small></div><div class="track"><i></i></div>',
 "background:#fff;max-width:280px;padding:9px 9px 18px;","Course,Progress",
 "Make progress and what happens next obvious."],
 ["card-property","Property listing","Real estate","High-level real-estate listing without crowding key facts.",
 '<div class="picture property"><span>◈</span><small>FEATURED</small></div><span class="eyebrow">MAKATI · CONDOMINIUM</span><h3>Modern city loft</h3><p>2 beds · 2 baths · 78 sqm</p><div class="bottom"><strong>₱9.8M</strong><span>View listing ↗</span></div>',
 "background:#fff;max-width:290px;padding:9px 9px 16px;","Property,Listing",
 "Important attributes should appear before decorative details."],
 ["card-menu","Restaurant menu item","Hospitality","A readable menu entry showing the dish and price.",
 '<div class="row"><span class="dish">◉</span><div><h3>Wild mushroom pasta</h3><p>Creamy sauce · Fresh basil · Parmesan</p><span class="tag">Bestseller</span></div></div><div class="bottom"><strong>₱425</strong><button type="button">＋ Add</button></div>',
 "background:#fff;max-width:320px;","Food,Menu",
 "Place pricing near the item and disclose important dietary information."],
 ["card-onboarding","Onboarding progress","Productivity","Show onboarding steps and a motivating next task.",
 '<div class="row"><h3>Set up your space</h3><span class="tag">3 / 4</span></div><div class="track"><i></i></div><p>Almost there. Invite your first teammate to finish setup.</p><button type="button">Invite teammate →</button>',
 "background:#fff;max-width:290px;","Onboarding,Progress",
 "Users should understand remaining work and why it helps."],
 ["card-weather","Weather summary","Dashboard","A compact weather presentation with location and conditions.",
 '<div class="row"><span class="eyebrow">MANILA</span><span>☼</span></div><div class="temperature">29° <small>Partly sunny</small></div><p>Feels like 32° · Humidity 68%</p><div class="bottom">Updated locally <span>↗</span></div>',
 "background:linear-gradient(155deg,#e5f4ff,#f5faff);max-width:285px;","Weather,Location",
 "Show units and freshness; this design uses sample, not live weather data."],
 ["card-repository","Code repository","Developer","Repository identity, status and activity overview.",
 '<div class="row"><span class="icon">⌘</span><span class="tag">Public</span></div><h3>designrepo / ui</h3><p>Composable components and best practices for builders.</p><div class="bottom"><span>☆ 1.2k</span><span>⑂ 218</span><span>TypeScript</span></div>',
 "background:#fff;max-width:310px;","Developer,Git",
 "Prefer clearly labeled project metadata over cryptic numbers."]
];

function createCard([id,title,segment,description,body,look,tags,guidance]:CardSpec):UIRecipe{
  const c=".xr-"+id;
  const prefix=c+" ";
  const base=c+"{display:block;width:min(100%,390px);border:1px solid #e7e4ef;border-radius:18px;padding:20px;color:#28243d;font:13px/1.55 system-ui;box-shadow:0 10px 26px #3025530d;"+look+"}";
  const common=
    prefix+"h3{font-size:17px;line-height:1.28;letter-spacing:-.45px;margin:10px 0 7px;color:inherit}"+
    prefix+"p{font-size:12px;line-height:1.6;color:#767085;margin:5px 0 13px}"+
    prefix+".top,"+prefix+".row,"+prefix+".bottom{display:flex;align-items:center;justify-content:space-between;gap:12px}"+
    prefix+".top{margin-bottom:12px}"+prefix+".bottom{border-top:1px solid #eeebf3;margin-top:15px;padding-top:12px;font-size:11px;color:#69637c;font-weight:650}"+
    prefix+".tag{display:inline-flex;align-items:center;gap:4px;border-radius:999px;background:#f0edff;color:#6553b6;font-size:9px;font-weight:780;letter-spacing:.2px;padding:6px 9px}"+
    prefix+".tag.warning{background:#fff0d9;color:#8a531d}"+
    prefix+".eyebrow{font-size:9px;letter-spacing:1.2px;font-weight:850;color:#8779a1}"+
    prefix+".icon{display:grid;place-items:center;width:32px;height:32px;background:#efecff;color:#6551c5;border-radius:10px;font-size:16px}"+
    prefix+".avatar{width:42px;height:42px;flex:none;display:grid;place-items:center;border-radius:50%;background:linear-gradient(140deg,#d8c8ff,#aee1f1);color:#413979;font-weight:800;font-size:13px}"+
    prefix+".person{display:flex;align-items:center;gap:10px;border-top:1px solid #eee9f2;padding-top:13px}"+
    prefix+".person strong,"+prefix+".person small{display:block}"+prefix+".person small{font-size:10px;color:#89849a;margin-top:3px}"+
    prefix+".stars{color:#df8a21;letter-spacing:2px;font-size:15px}"+prefix+".quote{color:#3a344f;font-size:13px;font-weight:500;line-height:1.7}"+
    prefix+".facts{display:flex;justify-content:center;gap:20px;border-top:1px solid #eeeaf4;border-bottom:1px solid #eeeaf4;padding:12px 0;margin:16px 0}"+
    prefix+".facts span{font-size:10px;color:#847e97}"+prefix+".facts b{display:block;font-size:16px;color:#302b42}"+
    prefix+"button{border:0;border-radius:10px;background:#6154ea;color:white;min-height:40px;padding:10px 14px;font-weight:750;font-size:11px;cursor:pointer}"+
    prefix+"button:focus-visible{outline:3px solid #bcb3ff;outline-offset:3px}"+
    prefix+".track{height:8px;border-radius:99px;background:#e9e6f3;overflow:hidden;margin-top:8px}"+
    prefix+".track i{display:block;width:72%;height:100%;background:#7262ea;border-radius:99px}"+
    prefix+".good{color:#168859}"+
    prefix+".chart{display:flex;align-items:flex-end;height:70px;gap:8px;margin-top:14px}"+
    prefix+".chart i{flex:1;border-radius:5px 5px 0 0;background:linear-gradient(180deg,#8376ff,#e3defe);height:35%}"+
    prefix+".chart i:nth-child(2),"+prefix+".chart i:nth-child(7){height:75%}"+
    prefix+".chart i:nth-child(3),"+prefix+".chart i:nth-child(6){height:56%}"+
    prefix+".chart i:nth-child(5){height:96%}"+prefix+".chart i:nth-child(9){height:85%}"+
    prefix+".picture{position:relative;height:110px;background:radial-gradient(circle at 45% 40%,#ddd1fa,#f3ebff 75%);border-radius:12px;margin-bottom:14px;display:flex;align-items:center;justify-content:center;overflow:hidden}"+
    prefix+".picture .orb{width:80px;height:80px;border-radius:24px;transform:rotate(-15deg);background:linear-gradient(145deg,#4a4779,#a7a0e4);box-shadow:12px 13px 18px #50427630}"+
    prefix+".picture>span:first-child:not(.orb){font-size:58px;color:#fff}"+
    prefix+".picture>span:last-child:not(:first-child){position:absolute;top:8px;left:8px;font-size:9px;color:#6753a9;font-weight:700;background:#ffffffab;padding:4px 6px;border-radius:4px}"+
    prefix+".picture.editorial{background:linear-gradient(125deg,#ac9ef6,#dfcbfa)}"+
    prefix+".picture.course{background:linear-gradient(125deg,#3d397d,#7666c8);color:white}"+
    prefix+".picture.property{background:linear-gradient(125deg,#f2caab,#b8cbd5)}"+
    prefix+".picture>small{position:absolute;bottom:8px;left:11px;color:#fff;font-size:9px;font-weight:750;letter-spacing:1px}"+
    prefix+".cost{font-size:31px;font-weight:850;letter-spacing:-1px;margin:12px 0}"+prefix+".cost span{font-size:11px;font-weight:500;color:#858092}"+
    prefix+".line{font-size:11px;margin-top:8px;color:#625c74}"+prefix+".big-icon{width:46px;height:46px;border-radius:12px;background:#eeeaff;color:#7261cb;display:grid;place-items:center;font-size:25px}"+
    prefix+".big-icon.gold{margin:0 auto 13px;background:#fff0c9;color:#c18519}"+
    prefix+".news{display:flex;align-items:center;gap:12px;border-top:1px solid #f0edf5;padding-top:10px;margin-top:10px}"+
    prefix+".news>span{display:grid;place-items:center;width:28px;height:28px;background:#ece9ff;color:#6c5abc;border-radius:8px}"+
    prefix+".news p{margin:0}"+prefix+".news small{display:block;color:#9893a7;font-size:10px}"+
    prefix+".mosaic{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:6px;height:104px;margin-bottom:12px}"+
    prefix+".mosaic span{display:grid;place-items:center;border-radius:9px;background:linear-gradient(130deg,#eab8f4,#cfd3ff);color:#fff;font-size:30px}"+
    prefix+".mosaic span:nth-child(2){background:linear-gradient(125deg,#b4eee3,#6ecdb4)}"+prefix+".mosaic span:nth-child(3){background:linear-gradient(125deg,#f5d2ab,#ffb6a8)}"+
    prefix+".task{display:flex;align-items:center;gap:9px;font-size:12px;margin:12px 0}"+prefix+".task input{accent-color:#665ce5;width:17px;height:17px}"+
    prefix+".bars{display:flex;gap:4px;margin-top:15px}"+prefix+".bars i{height:24px;flex:1;background:#74d2a9;border-radius:3px}"+prefix+".bars i:nth-child(5){background:#f1c46d}"+
    prefix+".temperature{font-size:41px;font-weight:800;letter-spacing:-2px}"+prefix+".temperature small{font-size:12px;font-weight:600;color:#64778b;letter-spacing:0}"+
    prefix+".event-date{display:grid;place-items:center;flex:none;width:67px;height:75px;border-radius:13px;background:#eeeaff;color:#6555d7}"+prefix+".event-date b{font-size:25px;line-height:1}"+prefix+".event-date span{font-size:10px;font-weight:800;letter-spacing:1px}"+
    prefix+".dish{font-size:39px;color:#d2a177}"+
    prefix+".number{font-size:29px;letter-spacing:-.8px}"+
    prefix+".status{font-size:9px;font-weight:750;color:#187452;background:#e6f7ee;border-radius:9px;padding:6px 8px}"+
    prefix+".more{margin-left:auto;color:#898399}"+
    prefix+"hr{border:0;border-top:1px solid #eae8f0;margin:16px 0}";
  const extras=id==="card-announcement" ? prefix+"p,"+prefix+".eyebrow{color:#ded9ff}"+prefix+"button{background:white;color:#5948be}":id==="card-glass-plus"? prefix+"p{color:#5b5d76}":id==="card-product"? prefix+".row{padding:0 5px}"+prefix+"button{width:100%;margin-top:10px}":id==="card-onboarding"? prefix+".track i{width:75%}":id==="card-plan"? prefix+".track i{width:64%}":"";
  return {
    id,title,description,category:"Cards",kind:"Component",tags:tags.split(","),markup:'<article class="xr-'+id+'">'+body+"</article>",
    css:base+common+extras,
    ux:{use:guidance||"Present one coherent entity or decision.",reason:"A card creates an understandable visual boundary for related information and actions.",accessibility:"Use semantic headings and explicit link/button labels; keep decorative icons hidden from assistive tech.",avoid:"Avoid nesting interactive cards inside clickable parents or overloading one card with many equal-priority actions."}
  };
}
export const cardRecipes:UIRecipe[]=cardSpecs.map(createCard);
