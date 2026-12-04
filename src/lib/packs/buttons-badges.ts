import type { UIRecipe } from "../expansion-types";

const focus = "focus-visible{outline:3px solid #b4a8ff;outline-offset:3px}";
const buttonStyles: Array<[string,string,string,string,string,string,string]> = [
  ["button-electric","Electric violet","Start building","background:#4935d4;color:#fff;box-shadow:0 7px 18px #4935d435;","A striking filled action suited to one primary decision.","Primary,CTA,Bold","Main action on a product screen"],
  ["button-emerald","Emerald success","Publish changes","background:#0b7a50;color:white;box-shadow:0 5px 14px #0875472a;","Positive completion action with strong label contrast.","Success,Action","Confirm a safe, positive action"],
  ["button-ink","Ink monochrome","Open workspace","background:#171923;color:#fff;","High-contrast monochrome action without decorative effects.","Neutral,Minimal","Editorial and professional applications"],
  ["button-coral","Coral action","Try the demo","background:#e64f62;color:white;","A friendly action designed for a warm brand personality.","Warm,CTA","Consumer onboarding"],
  ["button-sky","Sky blue","View analytics","background:#0865ba;color:white;","A clean blue button with restrained elevation.","Blue,Enterprise","Enterprise and dashboard primary actions"],
  ["button-sunset","Sunset gradient","Get inspired","background:linear-gradient(110deg,#ed5e62,#f28b47);color:white;box-shadow:0 8px 19px #e86e4d35;","Warm, high-energy gradient with a legible label.","Gradient,Marketing","Marketing hero sections"],
  ["button-aurora","Aurora gradient","Explore collection","background:linear-gradient(118deg,#4c46ce,#119b8c);color:white;box-shadow:0 7px 19px #4c46ce30;","A multi-hue gradient that keeps the control recognizable.","Gradient,Modern","Distinctive product onboarding"],
  ["button-lavender","Lavender tonal","View details","background:#e9e5ff;color:#4534b1;","Quiet tinted emphasis without competing with the primary action.","Soft,Tonal","Secondary actions near primary buttons"],
  ["button-sage","Sage tonal","See availability","background:#e3f3eb;color:#125b41;","Subdued green tonal treatment for gentle emphasis.","Soft,Calm","Scheduling and wellness interfaces"],
  ["button-rose","Rose tonal","Save for later","background:#fce7ed;color:#9a3158;","A subtle expressive color for saving and collecting.","Soft,Favorites","Low-emphasis personal actions"],
  ["button-bare","Bare text","Learn more →","border:0;background:transparent;color:#5346d2;padding-inline:7px;","A minimal action where no container treatment is needed.","Text,Low emphasis","Inline secondary actions"],
  ["button-elevated","Raised surface","Continue →","background:white;color:#28253a;border:1px solid #e4e1ee;box-shadow:0 5px 0 #d4cee5,0 12px 22px #22213c13;","Elevation communicates a clickable affordance.","Elevation,Depth","Tactile but professional controls"],
  ["button-border-glow","Gradient ring","Open editor ↗","background:white;color:#4e3ec2;border:2px solid transparent;background-image:linear-gradient(white,white),linear-gradient(120deg,#8066ff,#e875af);background-origin:border-box;background-clip:padding-box,border-box;","Colorful edge without sacrificing legible text.","Border,Accent","Special actions in a creative product"],
  ["button-dashed","Dashed utility","＋ Add section","background:white;border:1.5px dashed #988cd5;color:#5348a1;","An additive affordance distinct from a destructive action.","Outline,Creation","Empty or editable canvases"],
  ["button-circle-arrow","Circular arrow","↗","width:48px;min-width:48px;height:48px;padding:0;border-radius:50%;background:#28223c;color:white;font-size:23px;","An icon-forward link designed for contextual navigation.","Icon,Round","Feature cards with adjacent text"],
  ["button-outline-black","Hard outline","Browse products","background:white;border:2px solid #262235;color:#262235;border-radius:7px;","Strong outline for editorial commerce and action clusters.","Outline,Commerce","Black-and-white storefronts"],
  ["button-warm-shadow","Warm shadow","Join waitlist","background:#fff;color:#3a2641;border:1px solid #e7ccdd;box-shadow:4px 4px 0 #ecb7da;","A soft offset shadow provides a playful, handmade look.","Playful,Shadow","Creator and event sites"],
  ["button-neo","Neo-brutalist","Let's go ↗","background:#edff74;border:2px solid #1e2231;color:#1e2231;border-radius:4px;box-shadow:4px 4px 0 #1e2231;","Confident flat color and sharp offset shadow.","Brutalist,High contrast","Experimental brand marketing"],
  ["button-connect","Connect account","↗ Connect workspace","background:#24233b;color:#fff;box-shadow:inset 0 1px #ffffff2d;","A clear, medium-emphasis integration action.","Integration,Settings","Settings and connection panels"],
  ["button-wide","Wide mobile CTA","Continue to checkout","background:#5549df;color:white;width:min(100%,292px);","A single full-width button to reduce hunting on mobile.","Mobile,Checkout","Single-task mobile checkout"],
  ["button-download","Download action","↓ Download report","background:#eff3ff;color:#314b9d;border:1px solid #cbd5f4;","A file-oriented action with a leading directional icon.","Utility,File","Exports and downloadable reports"],
  ["button-counter","Count action","♡ Save  248","background:#fff;color:#382f58;border:1px solid #ded8ed;","Pair action intent and a useful count in one accessible target.","Social,Count","Engagement controls"],
  ["button-gradient-dark","Midnight gradient","Launch preview ✦","background:linear-gradient(115deg,#141726,#474166);color:#fff;box-shadow:0 8px 20px #27223830;","Dark, high-contrast hero action for premium interfaces.","Premium,Dark","SaaS premium upsells"],
  ["button-glass","Frosted button","Open panel ↗","background:linear-gradient(145deg,#ffffffed,#dfe4ffed);color:#3c3875;border:1px solid #ffffff;box-shadow:0 7px 18px #635f9a26;","Translucent look with a solid-color contrast fallback.","Glass,Surface","Decorative panels with stable backgrounds"]
];
const buttons: UIRecipe[] = buttonStyles.map(([id,title,label,style,description,tags,bestFor]) => {
  const cls="xr-"+id;
  const iconOnly=id==="button-circle-arrow";
  const base="."+cls+"{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;border:0;border-radius:12px;padding:11px 18px;font:700 13px/1.3 system-ui;cursor:pointer;transition:transform .15s,box-shadow .15s,background .15s;"+style+"}";
  const css=base+"."+cls+":hover{transform:translateY(-1px);filter:brightness(.98)}."+cls+":active{transform:translateY(1px)}."+cls+":"+focus+"@media(prefers-reduced-motion:reduce){."+cls+"{transition:none}}";
  return {
    id,title,description,category:"Buttons",kind:"Component",tags:tags.split(","),css,
    markup:'<button type="button" class="'+cls+'"'+(iconOnly?' aria-label="Open external page"':'')+'>'+label+"</button>",
    ux:{use:bestFor,reason:"Match visual prominence to action priority and keep the label explicit.",accessibility:iconOnly?"Give icon-only actions a descriptive accessible name and a visible keyboard focus.":"Provide 44px comfortable hit targets, predictable hover/focus and readable contrast.",avoid:"Avoid placing multiple equally prominent actions beside one another."}
  };
});
const badgeData: Array<[string,string,string,string,string]> = [
  ["badge-active","Active status","● Active","background:#e4f8ee;color:#167047;border-color:#c1ebd4;","An unmistakable text label accompanies the green indicator."],
  ["badge-pending","Pending status","◷ Pending","background:#fff5db;color:#81550e;border-color:#f3e1a7;","Indicate that an item requires review without suggesting failure."],
  ["badge-error","Error status","● Needs attention","background:#ffe8ec;color:#aa2d45;border-color:#f5bfcb;","Use both text and hue to communicate an error."],
  ["badge-beta","Beta label","✦ BETA","background:#ede9ff;color:#5948b8;border-color:#d5cafa;letter-spacing:1px;","Short status label for experimental functionality."],
  ["badge-new","New arrival","NEW","background:#dff9fa;color:#086b78;border-color:#b6e9ee;letter-spacing:1px;","Compact discovery indicator without excessive emphasis."],
  ["badge-trending","Trending","↗ +18.6%","background:#e7f7ed;color:#1a7a43;border-color:#c5ebd3;","Trend contains direction as well as color."],
  ["badge-featured","Featured","✧ Editor's pick","background:#fff0e2;color:#a85a18;border-color:#f5d0a9;","Editorial distinction for curated content."],
  ["badge-outline","Outline label","IN REVIEW","background:#fff;color:#5d5973;border-color:#cfcddd;letter-spacing:.8px;","Use subtle borders for secondary metadata."],
  ["badge-version","Version label","v2.7.0","background:#25263a;color:#eee9ff;border-color:#25263a;font-family:ui-monospace,monospace;","Version metadata deserves easy scanning."],
  ["badge-count-soft","Soft count","12 unread","background:#efedff;color:#5e54bd;border-color:#dad5fd;","A readable counter that is not an intrusive notification dot."],
  ["badge-live","Live indicator","● Live now","background:#e9fdf3;color:#087247;border-color:#c5f0d9;","Show live state without pulsing animation."],
  ["badge-discount","Discount badge","SAVE 25%","background:#fdf1ec;color:#b64b2c;border-color:#f7cbbf;","Communicate the size of a verified promotion directly."],
  ["badge-neutral","Neutral label","Archived","background:#eeeff2;color:#525563;border-color:#d9dbe0;","Muted styling for inactive historic records."],
  ["badge-priority","Priority label","▲ High priority","background:#fff0ef;color:#a83b35;border-color:#f5c8c4;","Provide explicit urgency wording, not color alone."]
];
const badges:UIRecipe[]=badgeData.map(([id,title,label,style,description])=>{
  const cls="xr-"+id;
  return {id,title,category:"Badges",kind:"Component",description,tags:["Status","Label","Metadata"],markup:'<span class="'+cls+'">'+label+"</span>",css:"."+cls+"{display:inline-flex;align-items:center;gap:6px;border:1px solid;padding:8px 12px;border-radius:999px;white-space:nowrap;font:750 11px/1 system-ui;"+style+"}",
  ux:{use:"Display a short, meaningful status or categorization.",reason:"Short labels outperform ambiguous color-only dots.",accessibility:"Use semantic text conveying status; ensure colors have sufficient contrast.",avoid:"Avoid labeling every item with several badges or communicating status by hue alone."}};
});
const chips:UIRecipe[] = [
  ["chip-filter","Filter chip","＋ Add filter","border:1px solid #cfc8f0;background:#f6f4ff;color:#5d4dad","An additive filter control."],
  ["chip-selected","Selected chip","✓ Selected","border:1px solid #b5a8ff;background:#635bff;color:white","Communicate active selection with both icon and color."],
  ["chip-removable","Removable tag","Design systems ×","border:1px solid #d6d6e5;background:#fff;color:#48415c","Close affordance belongs inside the same readable target."],
  ["chip-category","Category chip","◈ Product design","border:1px solid #c1e5ee;background:#e6f6fa;color:#2e7482","A low-priority category token."],
  ["chip-count","Choice counter","Projects  ·  12","border:1px solid #dad5ec;background:#faf9ff;color:#564e7e","Pair a category with a count for quick scanning."],
  ["chip-keyword","Keyword pill","# accessibility","border:1px dashed #c4bbef;background:#f3f1fd;color:#6255bc","A tag for documentation and content filtering."]
].map(([id,title,label,style,description])=>{
  const cls="xr-"+id;
  return {id,title,category:"Controls",kind:"Component",description,tags:["Chip","Filter","Selection"],markup:'<button type="button" class="'+cls+'" aria-pressed="false">'+label+"</button>",css:"."+cls+"{min-height:40px;border-radius:999px;padding:10px 14px;white-space:nowrap;cursor:pointer;font:650 12px system-ui;"+style+"}."+cls+":focus-visible{outline:3px solid #afa4f5;outline-offset:3px}",ux:{use:"Compact category/filter affordances.",reason:"A chip visually groups closely related decisions.",accessibility:"Make interactive chips buttons with state and adequate spacing.",avoid:"Do not replace a mandatory, discoverable main action with an obscure chip."}};
});

export const buttonAndBadgeRecipes: UIRecipe[]=[...buttons,...badges,...chips];
