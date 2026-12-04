import type { UIRecipe } from "../expansion-types";

type Spec=[string,string,string,string,string,string,string?];
const inputSpecs:Spec[] = [
 ["input-floating","Floating label field","An input with an always-visible label above its value.",
 '<label for="xr-float-email">Email address</label><input id="xr-float-email" type="email" placeholder="name@studio.com" autocomplete="email" /><small>Use your work email to continue.</small>',
 "max-width:310px;","Field,Form,Label","Retain persistent labels even when users enter a value."],
 ["input-password","Password with guidance","A password input with plain, actionable requirements.",
 '<label for="xr-strong-pass">Create password</label><input id="xr-strong-pass" type="password" autocomplete="new-password" placeholder="At least 12 characters" /><small>12+ characters recommended. Avoid reusing old passwords.</small>',
 "max-width:315px;","Password,Security","Do not rely on placeholder text as the sole label."],
 ["input-textarea","Multiline description","Textarea for longer, meaningful input.",
 '<label for="xr-long-note">Project description</label><textarea id="xr-long-note" rows="3" placeholder="What are you building?"></textarea><small>Keep it concise and helpful.</small>',
 "max-width:330px;","Textarea,Content","Provide a real label and helpful constraints."],
 ["input-select","Native select","A select field using reliable native keyboard behavior.",
 '<label for="xr-team-role">Workspace role</label><select id="xr-team-role"><option>Designer</option><option>Engineer</option><option>Project lead</option></select><small>Choose the closest description.</small>',
 "max-width:290px;","Select,Native","Native controls are ideal when available options are manageable."],
 ["input-search-pill","Rounded search field","Comfortable search input with distinctive pill geometry.",
 '<label for="xr-find-items">Search library</label><div class="searchrow"><span>⌕</span><input id="xr-find-items" type="search" placeholder="Search anything" /><kbd>⌘ K</kbd></div>',
 "max-width:330px;","Search,Pill","Make the search target discoverable and keyboard-operable."],
 ["input-inline-email","Inline email capture","A compact, single-purpose subscribe field.",
 '<label for="xr-newsletter-email">Newsletter email</label><div class="inline"><input id="xr-newsletter-email" type="email" placeholder="you@company.com" autocomplete="email"/><button type="button">Join ↗</button></div>',
 "max-width:350px;","Newsletter,Inline","On narrow screens, stack the call to action if the row becomes cramped."],
 ["input-credit","Payment card field","A payment-pattern shell without collecting real card data.",
 '<label for="xr-card-number">Card number</label><input id="xr-card-number" type="text" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" maxlength="23"/><small>Visual example only. Do not collect card data without a compliant provider.</small>',
 "max-width:310px;","Payment,Checkout","Use an established, PCI-compliant hosted payment field in production."],
 ["input-coupon","Discount code","Inline code redemption with clear action naming.",
 '<label for="xr-coupon">Promo code</label><div class="inline"><input id="xr-coupon" type="text" placeholder="WELCOME20" /><button type="button">Apply</button></div>',
 "max-width:335px;","Coupon,Commerce","Confirm the result and any effect on totals."],
 ["input-file","Document upload","An accessible file picker with informative file guidance.",
 '<label for="xr-upload">Attach a document</label><input id="xr-upload" type="file" accept=".pdf,.doc,.docx" /><small>PDF or Word files. Maximum size depends on your backend.</small>',
 "max-width:310px;","Upload,File","Keep a keyboard-operable native file input."],
 ["input-date","Appointment date","Native date selection with a clearly labeled field.",
 '<label for="xr-appointment">Choose appointment date</label><input id="xr-appointment" type="date" /><small>Timeslots become available after selecting a date.</small>',
 "max-width:305px;","Date,Booking","Include timezone and supported locale for actual bookings."],
 ["input-color","Color picker","A semantic color selection with a native color input.",
 '<label for="xr-accent">Brand accent</label><div class="inline"><input id="xr-accent" type="color" value="#635bff"/><strong>Primary accent</strong></div><small>Always check resulting text contrast.</small>',
 "max-width:300px;","Color,Design tokens","Color swatches must retain descriptive text alternatives."],
 ["input-range","Range control","A straightforward volume slider with visible endpoints.",
 '<label for="xr-volume">Notification volume</label><div class="range"><span>0%</span><input id="xr-volume" type="range" min="0" max="100" value="60" /><span>100%</span></div><small>Adjust how loud your preview sounds.</small>',
 "max-width:325px;","Slider,Control","Provide a numeric value or output in production."],
 ["input-radio","Radio choices","Mutually exclusive options with a semantic group.",
 '<fieldset><legend>Delivery speed</legend><label><input type="radio" name="xr-speed" checked /> Standard</label><label><input type="radio" name="xr-speed" /> Express</label><label><input type="radio" name="xr-speed" /> Next day</label></fieldset>',
 "max-width:260px;","Radio,Selection","Use radio inputs for one-of-many options."],
 ["input-checkbox-group","Checkbox preferences","Multi-select settings with independent checkboxes.",
 '<fieldset><legend>Notification preferences</legend><label><input type="checkbox" checked /> Product updates</label><label><input type="checkbox" /> Weekly digest</label><label><input type="checkbox" /> Design inspiration</label></fieldset>',
 "max-width:295px;","Checkbox,Settings","Use checkboxes for independent selections."],
 ["input-otp","Six-digit verification","A single semantic OTP field with a spacious visual layout.",
 '<label for="xr-otp-code">Verification code</label><input class="otp" id="xr-otp-code" type="text" maxlength="6" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" placeholder="000000"/><small>Enter the 6-digit code we sent you.</small>',
 "max-width:285px;","OTP,Authentication","Single-field OTP is easier for paste and assistive technology."],
 ["input-search-action","Search with action","Combines a search control and explicit action.",
 '<label for="xr-global-search">Search documentation</label><div class="inline"><input id="xr-global-search" type="search" placeholder="Find a topic" /><button type="button">Search</button></div>',
 "max-width:350px;","Search,Documentation","Keep the action visible when search is the primary task."],
 ["input-phone","Telephone number","Phone input with type and autocomplete hints.",
 '<label for="xr-phone">Phone number</label><input id="xr-phone" type="tel" autocomplete="tel" placeholder="+63 9XX XXX XXXX"/><small>Include your country code.</small>',
 "max-width:295px;","Phone,Contact","Do not assume users all belong to one country or number format."],
 ["input-url","Website URL","A focused field for link submissions.",
 '<label for="xr-website">Website address</label><input id="xr-website" type="url" placeholder="https://example.com" autocomplete="url"/><small>Include https:// for a valid web address.</small>',
 "max-width:330px;","URL,Link","Validate safely on the server when users submit URLs."],
 ["input-form-help","Field with help","A clear explanation of what an optional field means.",
 '<label for="xr-team-name">Team name <span>Optional</span></label><input id="xr-team-name" type="text" placeholder="e.g. Studio North"/><small>Only teammates in this workspace can see this name.</small>',
 "max-width:325px;","Help text,Form","Explain why information is requested when it is not obvious."]
];
const forms:UIRecipe[]=inputSpecs.map(([id,title,description,body,style,tags,use])=>{
  const c=".xr-"+id,p=c+" ";
  const rules=c+"{width:min(100%,360px);display:block;text-align:left;font:12px/1.5 system-ui;color:#342d48;"+style+"}"+
  p+"label{display:block;font-weight:750;font-size:12px;margin-bottom:8px;}"+
  p+"label span{font-weight:500;color:#9790a4;font-size:10px;margin-left:4px}"+
  p+"input:not([type=radio]):not([type=checkbox]):not([type=color]):not([type=file]):not([type=range]),"+p+"textarea,"+p+"select{width:100%;min-height:44px;border:1px solid #d8d3e6;background:white;border-radius:11px;padding:11px 12px;color:#312b43;font:13px system-ui;outline:0;box-sizing:border-box}"+
  p+"textarea{resize:vertical}"+p+"input:focus-visible,"+p+"textarea:focus-visible,"+p+"select:focus-visible{outline:3px solid #beb5ff;outline-offset:2px}"+
  p+"small{display:block;font-size:10px;line-height:1.55;color:#7b758c;margin-top:8px}"+
  p+".inline{display:flex;align-items:center;gap:8px}"+
  p+".inline input{flex:1;min-width:0}"+p+".inline button{border:0;border-radius:9px;min-height:43px;background:#675be7;color:white;padding:9px 12px;font-weight:750;cursor:pointer;white-space:nowrap}"+
  p+".searchrow{display:flex;align-items:center;gap:9px;border:1px solid #d8d3e6;border-radius:999px;background:white;padding:0 12px}"+
  p+".searchrow input{border:0!important;outline:0!important;min-width:0;flex:1}"+p+".searchrow kbd{font:10px ui-monospace,monospace;color:#978da7;white-space:nowrap}"+
  p+".range{display:flex;align-items:center;gap:10px;font-size:10px;color:#7a728d}"+p+".range input{flex:1;min-width:0;accent-color:#695ce6}"+
  p+"fieldset{border:0;padding:0;margin:0}"+p+"legend{font-weight:750;margin-bottom:11px}"+
  p+"fieldset label{display:flex;align-items:center;gap:9px;font-weight:600;margin:11px 0}"+p+"fieldset input{accent-color:#685ae8;width:17px;height:17px}"+
  p+"input[type=file]{font-size:11px;max-width:100%}"+p+"input[type=color]{width:48px;height:44px;padding:3px;background:white;border:1px solid #ddd6ea;border-radius:8px;cursor:pointer}"+
  p+".otp{letter-spacing:12px;font-size:22px!important;font-weight:800;text-align:center;font-family:ui-monospace,monospace!important}" ;
  return {id,title,description,category:"Inputs",kind:"Component",tags:tags.split(","),markup:'<div class="xr-'+id+'">'+body+"</div>",css:rules,
  ux:{use:use||"Help users enter a single well-defined type of data.",reason:"Explicit labels, sensible input types and concise help text prevent errors.",accessibility:"Associate labels with inputs, preserve native keyboard support, expose inline validation in production.",avoid:"Do not use placeholder text as a replacement for a label or collect unnecessary information."}};
});
const feedbackSpecs: Spec[]=[
 ["feedback-success-toast","Success toast","An unobtrusive acknowledgment with a clear result.",
 '<span class="symbol ok">✓</span><div><strong>Changes saved</strong><p>Your workspace is up to date.</p></div><span class="action">Undo</span>',
 "background:#fff;border-left:4px solid #25a575;","Toast,Success","Confirm meaningful actions without stealing focus."],
 ["feedback-warning-toast","Warning toast","Warn of a recoverable issue with a helpful next step.",
 '<span class="symbol warn">!</span><div><strong>Connection unstable</strong><p>Some updates might be delayed.</p></div>',
 "background:#fff;border-left:4px solid #e5a13b;","Toast,Warning","Keep the warning neutral and actionable."],
 ["feedback-error-toast","Error toast","A specific problem with a recovery action.",
 '<span class="symbol err">×</span><div><strong>Upload could not finish</strong><p>Check your connection and try again.</p></div><span class="action">Retry</span>',
 "background:#fff;border-left:4px solid #df5664;","Toast,Error","Prefer recovery instructions over vague failures."],
 ["feedback-info","Info notice","Contextual guidance with a clear hierarchy.",
 '<span class="symbol info">i</span><div><strong>Heads up</strong><p>This setting only affects your current workspace.</p></div>',
 "background:#f0f5ff;border-color:#c8d9fc;","Notice,Info","Tell users which scope a setting affects."],
 ["feedback-banner","Announcement banner","A compact message with one logical action.",
 '<span class="symbol info">✦</span><div><strong>New tools are here</strong><p>Explore the improved editor experience.</p></div><span class="action">Explore →</span>',
 "background:#efecff;border-color:#d8d1ff;","Banner,Announcement","Keep optional announcements dismissible in production."],
 ["feedback-loading-dots","Loading dots","An understated motion affordance for pending work.",
 '<div class="dots" role="status" aria-label="Loading content"><i></i><i></i><i></i><span class="sr">Loading content</span></div>',
 "border:0;background:transparent;box-shadow:none;justify-content:center;","Loading,Motion","Use only while something is actually pending."],
 ["feedback-step-progress","Step progress","Four-step progress tracker with current step indicated.",
 '<div class="steps"><span class="done">✓</span><i></i><span class="done">✓</span><i></i><span class="current">3</span><i></i><span>4</span></div><div><strong>Step 3 of 4</strong><p>Review your choices before continuing.</p></div>',
 "background:#fff;flex-direction:column;align-items:stretch;max-width:290px;","Stepper,Progress","Explain the current stage in words, not just numerals."],
 ["feedback-empty","Empty results","A helpful empty state with an obvious next action.",
 '<div class="empty-icon">⌕</div><div class="empty-text"><strong>No results yet</strong><p>Try another search or clear your filters.</p><button type="button">Clear filters</button></div>',
 "background:#fff;flex-direction:column;text-align:center;max-width:275px;","Empty state,Search","Avoid dead ends and blame-free recovery."],
 ["feedback-skeleton-lines","Content skeleton","A skeleton communicating content shape without fake data.",
 '<div class="skull" aria-hidden="true"></div><div class="skeleton"><i></i><i></i><i></i></div>',
 "background:#fff;max-width:260px;","Skeleton,Loading","Do not show skeletons when content is not truly loading."],
 ["feedback-progress-ring","Circular progress","Circular visual progress with a redundant text percentage.",
 '<div class="ring" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Sync progress"><span>75%</span></div><div><strong>Syncing files</strong><p>Almost finished.</p></div>',
 "background:#fff;","Progress,Async","Provide aria-valuenow and text so meaning is not purely visual."],
 ["feedback-offline","Offline indicator","A non-alarming status with resilient next steps.",
 '<span class="symbol warn">⌁</span><div><strong>You are offline</strong><p>Reconnect to sync your latest changes.</p></div>',
 "background:#fff8e9;border-color:#efddb7;","Offline,Status","Do not imply content is lost unless confirmed."],
 ["feedback-confirm","Confirmation callout","A concise irreversible-action prompt with clear alternatives.",
 '<div class="confirm"><strong>Delete this draft?</strong><p>This action cannot be undone.</p><div><button type="button">Cancel</button><button class="danger" type="button">Delete draft</button></div></div>',
 "background:#fff;max-width:315px;","Confirmation,Destructive","Put consequences and cancel choice ahead of destructive confirmation."],
 ["feedback-inbox-state","Inbox zero","Friendly success state celebrating an empty inbox.",
 '<div class="empty-icon">✓</div><div class="empty-text"><strong>You are all caught up!</strong><p>No messages need your attention right now.</p></div>',
 "background:#f4fbf7;border-color:#d4ebde;flex-direction:column;max-width:265px;text-align:center;","Inbox,Success","Celebrate without forcing repeated animation."],
 ["feedback-rate-limit","Rate limit guidance","Clear guidance when an action is temporarily unavailable.",
 '<span class="symbol info">◷</span><div><strong>Too many requests</strong><p>Try again in a moment. Your work is safe.</p></div>',
 "background:#f7f7fe;","Rate limit,Error","Use concrete retry times when the backend provides them."]
];
const feedback:UIRecipe[]=feedbackSpecs.map(([id,title,description,body,look,tags,use])=>{
  const c=".xr-"+id,p=c+" ";
  const css=c+"{display:flex;align-items:center;gap:13px;width:min(100%,380px);border:1px solid #e3e1ee;border-radius:14px;padding:15px;box-shadow:0 8px 20px #25234009;color:#28243b;font:12px/1.5 system-ui;"+look+"}"+
    p+"strong{font-size:12px;font-weight:780}"+p+"p{font-size:11px;line-height:1.6;color:#757084;margin:4px 0 0}"+
    p+".symbol{width:30px;height:30px;border-radius:10px;flex:none;display:grid;place-items:center;font-size:16px;font-weight:800}"+
    p+".symbol.ok{background:#d9f5e6;color:#1b8c5b}"+p+".symbol.warn{background:#fff0cc;color:#8f6114}"+
    p+".symbol.err{background:#ffe3e5;color:#bf4558}"+p+".symbol.info{background:#e0e7ff;color:#4e5cc7}"+
    p+".action{color:#5a50c9;font-size:11px;font-weight:800;margin-left:auto;white-space:nowrap}"+
    p+".dots{display:flex;align-items:center;justify-content:center;gap:8px;width:100%}"+
    p+".dots i{display:block;width:11px;height:11px;border-radius:50%;background:#6656e6;animation:xdot 1s ease-in-out infinite}"+
    p+".dots i:nth-child(2){animation-delay:.15s}"+p+".dots i:nth-child(3){animation-delay:.3s}"+
    "@keyframes xdot{0%,100%{opacity:.35;transform:translateY(0)}50%{opacity:1;transform:translateY(-5px)}}"+
    "@media(prefers-reduced-motion:reduce){"+p+".dots i{animation:none}}"+
    p+".sr{position:absolute;width:1px;height:1px;clip:rect(0,0,0,0);overflow:hidden}"+
    p+".steps{display:flex;align-items:center;gap:5px;justify-content:center;margin-bottom:13px}"+
    p+".steps span{width:25px;height:25px;border-radius:50%;display:grid;place-items:center;background:#e8e5f1;color:#706a85;font-size:11px;font-weight:800}"+
    p+".steps span.done{background:#dff5e8;color:#208853}"+p+".steps span.current{background:#6759eb;color:#fff}"+
    p+".steps i{height:2px;flex:1;background:#ddd7e9}"+
    p+".empty-icon{width:49px;height:49px;border-radius:17px;background:#eeeaff;color:#6452d4;display:grid;place-items:center;font-size:24px;font-weight:700}"+
    p+".empty-text button{border:0;border-radius:9px;background:#675be7;color:#fff;font-size:11px;font-weight:750;padding:10px 15px;margin-top:10px;min-height:39px;cursor:pointer}"+
    p+".skull{width:41px;height:41px;flex:none;border-radius:50%;background:#ebe9f2}"+
    p+".skeleton{display:grid;gap:9px;width:100%}"+p+".skeleton i{height:9px;border-radius:7px;background:#eae8f1}"+p+".skeleton i:last-child{width:65%}"+
    p+".ring{width:67px;height:67px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#7060e9 75%,#eeebf6 0)}"+
    p+".ring span{width:51px;height:51px;border-radius:50%;display:grid;place-items:center;background:white;font-size:13px;font-weight:800;color:#423b6a}"+
    p+".confirm{width:100%}"+p+".confirm>div{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}"+
    p+".confirm button{border:1px solid #ddd9e8;background:white;color:#49435d;border-radius:9px;min-height:38px;padding:8px 12px;cursor:pointer;font-weight:700}"+
    p+".confirm button.danger{background:#c94055;color:white;border-color:#c94055}";
  return {id,title,description,category:"Feedback",kind:"Component",tags:tags.split(","),markup:'<div class="xr-'+id+'">'+body+"</div>",css,
  ux:{use:use||"Communicate system status and help people proceed.",reason:"Concise and honest feedback reduces uncertainty.",accessibility:"Use an appropriate live region for real updates; never rely on movement, icons or color alone.",avoid:"Do not show success or failure claims unless the underlying action actually completed."}};
});
export const inputAndFeedbackRecipes:UIRecipe[]=[...forms,...feedback];
