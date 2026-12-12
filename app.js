(function () {
  "use strict";

  const ICONS = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
    agents: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15z"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="21" y1="6" x2="14" y2="6"/><line x1="10" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="18" x2="16" y2="18"/><line x1="12" y1="18" x2="3" y2="18"/><circle cx="12" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="14" cy="18" r="2"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    trend: '<svg class="warn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  };

  function platformIcon(kind) {
    const k = (kind || "").toLowerCase();
    let name = "Web", svg = "";
    if (k.includes("reddit")) {
      name = "Reddit";
      svg = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#FF4500"/><circle cx="12" cy="13.4" r="4.6" fill="#fff"/><circle cx="7.4" cy="12.6" r="1.4" fill="#fff"/><circle cx="16.6" cy="12.6" r="1.4" fill="#fff"/><circle cx="10.2" cy="13.2" r="0.95" fill="#FF4500"/><circle cx="13.8" cy="13.2" r="0.95" fill="#FF4500"/><path d="M10.2 15.5c.95.65 2.65.65 3.6 0" stroke="#FF4500" stroke-width="1.15" stroke-linecap="round" fill="none"/><path d="M12 8.8 13.4 5.9l2.4.55" stroke="#fff" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="16.7" cy="6.6" r="1.15" fill="#fff"/></svg>';
    } else if (k.includes("facebook")) {
      name = "Facebook";
      svg = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#1877F2"/><path fill="#fff" d="M13.4 20v-6.6h2.2l.35-2.6h-2.55V9.1c0-.75.22-1.26 1.32-1.26H16V5.5c-.26-.04-1.15-.12-2.18-.12-2.16 0-3.64 1.3-3.64 3.7v1.72H7.9v2.6h2.28V20h3.22z"/></svg>';
    } else if (k.includes("craigslist")) {
      name = "Craigslist";
      svg = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#5F259F"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M12 6.4v11.2M12 12l-3.9 3.9M12 12l3.9 3.9" stroke="#fff" stroke-width="1.55" stroke-linecap="round"/></svg>';
    } else if (k.includes("email")) {
      name = "Email";
      svg = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#0878F9"/><rect x="5" y="7" width="14" height="10" rx="2" fill="none" stroke="#fff" stroke-width="1.75"/><path d="m5.5 8.2 6.5 4.6 6.5-4.6" fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    } else {
      svg = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#475569"/><circle cx="12" cy="12" r="5.8" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M6.4 12h11.2M12 6.2a8.5 8.5 0 0 1 0 11.6 8.5 8.5 0 0 1 0-11.6z" fill="none" stroke="#fff" stroke-width="1.5"/></svg>';
    }
    return `<span class="zb-platico" title="${name}" aria-label="${name}">${svg}</span>`;
  }

  const state = {
    tab: "today",
    leadIdx: 0,
    inboxFilter: "ALL",
    agentSubtab: "agents",
    showAddAgent: false,
    addMode: "auto",
    bizName: "Mobile Auto Detailing",
    bizArea: "Austin, TX",
    bizSite: "https://apexmobiledetailing.example",
    emailConnected: false,
    emailProvider: "",
    leads: [
      {
        id: 1,
        platform: "craigslist",
        when: "35 min ago",
        value: "$450",
        status: "NEW",
        url: "https://austin.craigslist.org/lbg/detailing-vans",
        quote: "Need 3 company sprinter vans washed and interior detailed at our warehouse off Burnet Rd this week. Paying $450 cash/invoice.",
        draft: "Hi! I saw your post:\n\n\"Need 3 company sprinter vans washed and interior detailed at our warehouse off Burnet Rd this week. Paying $450 cash/invoice.\"\n\nI'm with Apex Mobile Detailing — we do fleet & mobile detailing around Austin, TX and can come straight to your Burnet Rd warehouse this week.\n\nHappy to lock in a time and send an invoice — just reply here!\n\nThanks,\nApex Mobile Detailing"
      },
      {
        id: 2,
        platform: "reddit",
        when: "1 hour ago",
        value: "$220",
        status: "NEW",
        url: "https://www.reddit.com/r/Austin/comments/detailing_rec",
        quote: "Looking for a mobile detailer in South Austin who can do a full interior shampoo + exterior clay/wax on a 2022 Tesla Model Y this Friday.",
        draft: "Hey! I run Apex Mobile Detailing here in Austin — we specialize in mobile interior shampoo + clay & sealant packages for Teslas right in your driveway.\n\nWe have a Friday morning or afternoon slot open in South Austin. Want me to text over our exact quote and availability?\n\n— Apex Mobile Detailing"
      },
      {
        id: 3,
        platform: "facebook",
        when: "2 hours ago",
        value: "$185",
        status: "NEW",
        url: "https://www.facebook.com/groups/austincarowners/posts/88412",
        quote: "Anyone know a reliable mobile car detailer who comes to Cedar Park? Dog hair everywhere in my SUV after a road trip.",
        draft: "Hi! We cover Cedar Park every day with Apex Mobile Detailing — pet hair extraction + deep interior detail is one of our most requested services.\n\nI can get your SUV looking spotless at your home this week. Message me if you'd like a quick quote!"
      }
    ],
    agents: [
      { id: 101, platform: "reddit", title: "r/Austin — mobile detailing search", url: "https://www.reddit.com/r/Austin/search/?q=detailing", checked: "Checked 35 min ago", prompt: "People asking for mobile auto detailing or car wash recommendations in Austin" },
      { id: 102, platform: "facebook", title: "Austin Car Owners Group", url: "https://www.facebook.com/groups/austincarowners/", checked: "Checked 35 min ago", prompt: "Local drivers looking for interior detailing, pet hair removal, or ceramic coating" },
      { id: 103, platform: "craigslist", title: "Austin Gigs — detailing", url: "https://austin.craigslist.org/search/ggg?query=detailing", checked: "Checked 35 min ago", prompt: "Fleet wash, sprinter van, or private detailing gigs in Austin area" },
      { id: 104, platform: "web", title: "King Detail Austin — Packages & Pricing", url: "https://kingdetailaustin.example/pricing", checked: "Checked 35 min ago", prompt: "Watch competitor package prices and seasonal promos for changes" }
    ]
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("zbToast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function autoFitTextareas() {
    document.querySelectorAll(".zb-reply-box textarea").forEach(ta => {
      ta.style.height = "auto";
      ta.style.height = Math.max(ta.scrollHeight, 72) + "px";
    });
  }

  function renderNav() {
    const waitingN = state.leads.filter(l => l.status === "NEW").length;
    const agentsN = state.agents.length;
    const items = [
      { id: "today", label: "Today", short: "Today", icon: ICONS.today, count: 0 },
      { id: "agents", label: "AI Agents", short: "Agents", icon: ICONS.agents, count: agentsN },
      { id: "inbox", label: "Lead Inbox", short: "Inbox", icon: ICONS.inbox, count: waitingN },
      { id: "email", label: "Smart Email", short: "Mail", icon: ICONS.email, count: 0 },
      { id: "settings", label: "Settings", short: "Settings", icon: ICONS.settings, count: 0 },
    ];
    document.getElementById("zbSideNav").innerHTML = items.map(it => `
      <button type="button" class="${state.tab === it.id ? "on" : ""}" data-nav="${it.id}">
        ${it.icon}
        <span>${it.label}</span>
        ${it.count > 0 ? `<span class="zb-navcnt">${it.count}</span>` : ""}
      </button>
    `).join("");
    document.getElementById("zbMobileNav").innerHTML = items.map(it => `
      <button type="button" class="${state.tab === it.id ? "on" : ""}" data-nav="${it.id}">
        ${it.icon}<span>${it.short}</span>
      </button>
    `).join("");
  }

  function renderToday() {
    const waiting = state.leads.filter(l => l.status === "NEW");
    if (state.leadIdx >= waiting.length) state.leadIdx = 0;
    const cur = waiting[state.leadIdx];

    const pagerHtml = waiting.length > 1 ? `
      <div class="zb-pager">
        <span>${state.leadIdx + 1} / ${waiting.length}</span>
        <button type="button" class="zb-pager-btn" data-act="prev" aria-label="Previous lead">${ICONS.chevL}</button>
        <button type="button" class="zb-pager-btn" data-act="next" aria-label="Next lead">${ICONS.chevR}</button>
      </div>
    ` : "";

    const guideHtml = `
      <div class="zb-guide-bar" aria-label="How Zenvobird works">
        <button type="button" class="zb-guide-step done" data-nav="settings">
          <span class="zb-guide-num">✓</span>
          <span class="zb-guide-txt"><strong>1. Your business</strong><span>Profile saved</span></span>
        </button>
        <button type="button" class="zb-guide-step ${state.agents.length ? "done" : "on"}" data-act="open-add-agent">
          <span class="zb-guide-num">${state.agents.length ? "✓" : "2"}</span>
          <span class="zb-guide-txt"><strong>2. AI Agents watching</strong><span>${state.agents.length} active</span></span>
        </button>
        <button type="button" class="zb-guide-step ${waiting.length ? "on" : "done"}" data-nav="inbox">
          <span class="zb-guide-num">${waiting.length ? "3" : "✓"}</span>
          <span class="zb-guide-txt"><strong>3. Approve replies</strong><span>${waiting.length ? waiting.length + " waiting below" : "All caught up"}</span></span>
        </button>
      </div>
    `;

    const hintHtml = cur
      ? `<p class="zb-step-hint"><strong>Next step</strong> · Review this lead and click <strong>Approve</strong> — Zenvobird drafted the reply for you.</p>`
      : `<p class="zb-step-hint"><strong>Next step</strong> · Click <strong>Check now</strong> to scan immediately, or click <strong>+ New AI Agent</strong> to auto-build more agents.</p>`;

    const focusHtml = cur ? `
      <article class="zb-card">
        <div class="zb-card-meta">
          <div class="zb-card-meta-l">${platformIcon(cur.platform)}<span>${esc(cur.when)}</span></div>
          <div class="zb-card-meta-r">
            <span class="zb-pill ok">${esc(cur.value)}</span>
            <a class="zb-icon-btn" href="${esc(cur.url)}" target="_blank" rel="noopener" title="Open original post" aria-label="Open original post">${ICONS.ext}</a>
          </div>
        </div>
        <p class="zb-quote">${esc(cur.quote)}</p>
        <div class="zb-reply-box">
          <div class="zb-reply-head">
            <span>Draft reply</span>
            <button type="button" class="zb-copy-btn" data-copy-id="${cur.id}">Copy</button>
          </div>
          <textarea data-draft-id="${cur.id}">${esc(cur.draft)}</textarea>
        </div>
        <div class="zb-actions">
          <button type="button" class="zb-btn-primary" data-lead-act="CONTACTED" data-id="${cur.id}">Approve</button>
          <button type="button" class="zb-btn-secondary" data-nav="inbox">Open</button>
          <div class="zb-actions-r">
            <button type="button" class="zb-btn-quiet" data-lead-act="SKIPPED" data-id="${cur.id}">Skip</button>
          </div>
        </div>
      </article>
    ` : `
      <article class="zb-card">
        <h2>All caught up</h2>
        <p class="zb-sub" style="margin:0.35rem 0 1rem">${state.agents.length} active AI Agents watching for new leads and page updates.</p>
        <div class="zb-actions">
          <button type="button" class="zb-btn-primary" data-act="check-all">Check now</button>
          <button type="button" class="zb-btn-secondary" data-act="open-add-agent">${ICONS.plus}<span>New AI Agent</span></button>
        </div>
      </article>
    `;

    const agentsHtml = state.agents.slice(0, 4).map(a => `
      <div class="zb-row">
        <div class="zb-row-main">
          ${platformIcon(a.platform)}
          <div class="zb-row-info">
            <div class="zb-row-title">${esc(a.title)}</div>
            <div class="zb-row-sub">${esc(a.checked)}</div>
          </div>
        </div>
        <div class="zb-row-act">
          <button type="button" class="zb-icon-btn" data-check-agent="${a.id}" aria-label="Check now" title="Check now">${ICONS.refresh}</button>
        </div>
      </div>
    `).join("");

    return `
      <div class="zb-stage">
        <div class="zb-head">
          <div>
            <h1>Welcome back</h1>
            <p class="zb-sub">Here's what's new since your last check</p>
          </div>
          <div class="zb-head-r">
            ${pagerHtml}
            <button type="button" class="zb-btn-secondary" data-act="open-add-agent">${ICONS.plus}<span>New AI Agent</span></button>
          </div>
        </div>
        ${guideHtml}
        ${hintHtml}
        ${focusHtml}
        <div class="zb-sec-head">
          <h2>Your AI Agents</h2>
          <button type="button" data-nav="agents">Manage all →</button>
        </div>
        <div class="zb-list">${agentsHtml}</div>
        <div class="zb-whispers">
          <button type="button" class="zb-whisper" data-nav="agents">
            ${ICONS.trend}
            <span class="zb-whisper-txt">King Detail Austin dropped Full Interior from $189 to $159</span>
            <span>→</span>
          </button>
          ${!state.emailConnected ? `
            <button type="button" class="zb-whisper" data-nav="email">
              <span class="accent" style="display:inline-flex;color:var(--zb-accent)">${ICONS.email}</span>
              <span class="zb-whisper-txt">Connect Gmail or Outlook for Smart Email</span>
              <span>→</span>
            </button>
          ` : ""}
          <button type="button" class="zb-whisper" data-nav="inbox">
            ${ICONS.cal}
            <span class="zb-whisper-txt">Activity calendar</span>
            <span>→</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderAgents() {
    const addForm = state.showAddAgent ? `
      <div class="zb-card" style="margin-bottom:1rem">
        <div class="zb-mode-tabs" role="tablist">
          <button type="button" class="zb-mode-tab ${state.addMode === "auto" ? "on" : ""}" data-addmode="auto">Auto-build for me</button>
          <button type="button" class="zb-mode-tab ${state.addMode === "manual" ? "on" : ""}" data-addmode="manual">Paste a URL manually</button>
        </div>
        ${state.addMode === "auto" ? `
          <form id="zbAutoAgentForm">
            <h2>Auto-build AI Agents</h2>
            <p class="zb-sub" style="margin:0.25rem 0 0">Describe your business once — Zenvobird automatically finds the right local communities and creates working AI Agents for you.</p>
            <div class="zb-vform">
              <div class="zb-field">
                <label for="autoWhat">What do you sell or do?</label>
                <input class="zb-input" id="autoWhat" required value="${esc(state.bizName)}" placeholder="e.g. Mobile auto detailing, roof repair, wedding photography">
              </div>
              <div class="zb-field">
                <label for="autoArea">Where are your customers?</label>
                <input class="zb-input" id="autoArea" value="${esc(state.bizArea)}" placeholder="e.g. Austin, TX or Remote / Nationwide">
              </div>
              <div class="zb-field">
                <label for="autoSite">Your website or a competitor site (optional)</label>
                <input class="zb-input" id="autoSite" value="${esc(state.bizSite)}" placeholder="https://yoursite.com">
              </div>
            </div>
            <div class="zb-actions">
              <button type="submit" class="zb-btn-primary">Auto-create &amp; scan now</button>
              <button type="button" class="zb-btn-quiet" data-act="close-add-agent">Cancel</button>
            </div>
          </form>
        ` : `
          <form id="zbAddAgentForm">
            <h2>Create AI Agent from URL</h2>
            <p class="zb-sub" style="margin:0.25rem 0 0">Paste any website, competitor pricing page, or community URL you want watched.</p>
            <div class="zb-vform">
              <div class="zb-field">
                <label for="agUrl">Website or community URL</label>
                <input class="zb-input" id="agUrl" required placeholder="https://reddit.com/r/Austin or competitor site">
              </div>
              <div class="zb-field">
                <label for="agPrompt">What should this AI Agent watch for?</label>
                <input class="zb-input" id="agPrompt" required placeholder="e.g. People asking for mobile detailing or price changes">
              </div>
            </div>
            <div class="zb-actions">
              <button type="submit" class="zb-btn-primary">Create &amp; check now</button>
              <button type="button" class="zb-btn-quiet" data-act="close-add-agent">Cancel</button>
            </div>
          </form>
        `}
      </div>
    ` : "";

    const rows = state.agents.map(a => `
      <div class="zb-row">
        <div class="zb-row-main">
          ${platformIcon(a.platform)}
          <div class="zb-row-info">
            <div class="zb-row-title">${esc(a.title)} <span class="zb-pill ok">Active</span></div>
            <div class="zb-row-sub">${esc(a.checked)} · ${esc(a.prompt)}</div>
          </div>
        </div>
        <div class="zb-row-act">
          <button type="button" class="zb-icon-btn" data-check-agent="${a.id}" aria-label="Check now" title="Check now">${ICONS.refresh}</button>
          <button type="button" class="zb-btn-quiet" data-rm-agent="${a.id}">Remove</button>
        </div>
      </div>
    `).join("");

    return `
      <div class="zb-stage-wide">
        <div class="zb-head">
          <div>
            <h1>AI Agents</h1>
            <p class="zb-sub">Describe what you sell to auto-build agents, or paste any URL manually</p>
          </div>
          <div class="zb-head-r">
            <button type="button" class="zb-btn-primary" data-act="toggle-add-agent">${ICONS.plus}<span>New AI Agent</span></button>
          </div>
        </div>
        <div class="zb-tabs">
          <button type="button" class="zb-tab ${state.agentSubtab === "agents" ? "on" : ""}" data-agtab="agents">AI Agents (${state.agents.length})</button>
          <button type="button" class="zb-tab ${state.agentSubtab === "competitors" ? "on" : ""}" data-agtab="competitors">Competitors (1)</button>
          <button type="button" class="zb-tab ${state.agentSubtab === "suggestions" ? "on" : ""}" data-agtab="suggestions">Suggestions</button>
        </div>
        ${addForm}
        <div class="zb-list">${rows}</div>
      </div>
    `;
  }

  function renderInbox() {
    const counts = {
      ALL: state.leads.length,
      NEW: state.leads.filter(l => l.status === "NEW").length,
      CONTACTED: state.leads.filter(l => l.status === "CONTACTED").length,
      SKIPPED: state.leads.filter(l => l.status === "SKIPPED").length,
    };
    const list = state.inboxFilter === "ALL"
      ? state.leads
      : state.leads.filter(l => l.status === state.inboxFilter);
    const labelMap = { NEW: "Waiting", CONTACTED: "Replied", SKIPPED: "Skipped" };

    const cards = list.length ? list.map(l => `
      <article class="zb-card">
        <div class="zb-card-meta">
          <div class="zb-card-meta-l">
            ${platformIcon(l.platform)}
            <span class="zb-pill ${l.status === "CONTACTED" ? "ok" : ""}">${labelMap[l.status] || l.status}</span>
            <span>${esc(l.when)}</span>
          </div>
          <div class="zb-card-meta-r">
            <span class="zb-pill ok">${esc(l.value)}</span>
            <a class="zb-icon-btn" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="Open original post">${ICONS.ext}</a>
          </div>
        </div>
        <p class="zb-quote">${esc(l.quote)}</p>
        <div class="zb-actions">
          ${l.status === "NEW" ? `<button type="button" class="zb-btn-primary" data-lead-act="CONTACTED" data-id="${l.id}">Approve</button>` : ""}
          <button type="button" class="zb-btn-secondary" data-copy-id="${l.id}">Copy draft</button>
          ${l.status !== "SKIPPED" ? `<div class="zb-actions-r"><button type="button" class="zb-btn-quiet" data-lead-act="SKIPPED" data-id="${l.id}">Skip</button></div>` : ""}
        </div>
      </article>
    `).join("") : `<div class="zb-card"><p class="zb-sub" style="margin:0">Nothing in this filter right now.</p></div>`;

    return `
      <div class="zb-stage-wide">
        <div class="zb-head">
          <div>
            <h1>Lead Inbox</h1>
            <p class="zb-sub">Approve drafted replies, track replied leads, or manage Auto Reply</p>
          </div>
        </div>
        <div class="zb-tabs">
          <button type="button" class="zb-tab ${state.inboxFilter === "ALL" ? "on" : ""}" data-filter="ALL">All (${counts.ALL})</button>
          <button type="button" class="zb-tab ${state.inboxFilter === "NEW" ? "on" : ""}" data-filter="NEW">Waiting (${counts.NEW})</button>
          <button type="button" class="zb-tab ${state.inboxFilter === "CONTACTED" ? "on" : ""}" data-filter="CONTACTED">Replied (${counts.CONTACTED})</button>
          <button type="button" class="zb-tab ${state.inboxFilter === "SKIPPED" ? "on" : ""}" data-filter="SKIPPED">Skipped (${counts.SKIPPED})</button>
        </div>
        <div class="zb-stack">${cards}</div>
      </div>
    `;
  }

  function renderEmail() {
    const statusCard = state.emailConnected ? `
      <div class="zb-card">
        <div class="zb-card-meta">
          <div class="zb-card-meta-l">
            ${platformIcon("email")}
            <span class="zb-pill ok">Connected</span>
            <span>apex.detailing@${state.emailProvider === "Outlook" ? "outlook.com" : "gmail.com"} (${state.emailProvider})</span>
          </div>
        </div>
        <p class="zb-quote" style="margin-bottom:0.75rem">Zenvobird watches incoming inquiries, drafts tailored replies, and holds every outgoing email for your approval.</p>
        <div class="zb-conn-row">
          <button type="button" class="zb-btn-primary" data-act="check-email">Check my email now</button>
          <button type="button" class="zb-btn-quiet" data-act="disconnect-email">Disconnect</button>
        </div>
      </div>
    ` : `
      <div class="zb-card">
        <h2>Connect your inbox</h2>
        <p class="zb-sub" style="margin:0.35rem 0 0">Connect Gmail or Outlook so Zenvobird catches customer inquiries and prepares ready-to-approve email replies. Nothing is ever sent without your okay.</p>
        <div class="zb-conn-row">
          <button type="button" class="zb-btn-primary" data-connect-mail="Gmail">Connect with Gmail</button>
          <button type="button" class="zb-btn-secondary" data-connect-mail="Outlook">Connect with Outlook</button>
        </div>
        <details class="zb-fold">
          <summary>Sending permissions &amp; agreement (only needed when enabling sending)</summary>
          <p>You keep full control over every reply. Drafts stay in your queue until you explicitly click Approve, and you can disconnect your inbox in one click at any time.</p>
        </details>
      </div>
    `;

    return `
      <div class="zb-stage-wide">
        <div class="zb-head">
          <div>
            <h1>Smart Email</h1>
            <p class="zb-sub">Catch buyer inquiries from your mailbox and approve replies cleanly</p>
          </div>
        </div>
        ${statusCard}
      </div>
    `;
  }

  function renderSettings() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return `
      <div class="zb-stage-wide">
        <div class="zb-head">
          <div>
            <h1>Settings</h1>
            <p class="zb-sub">Business profile, check schedule, appearance, and account preferences</p>
          </div>
        </div>
        <div class="zb-stack">
          <form class="zb-card" id="zbBizForm">
            <h2>Business profile</h2>
            <p class="zb-sub" style="margin:0.25rem 0 0">Used automatically when Zenvobird builds AI Agents and drafts replies.</p>
            <div class="zb-vform">
              <div class="zb-field">
                <label for="bizName">What do you do?</label>
                <input class="zb-input" id="bizName" value="${esc(state.bizName)}">
              </div>
              <div class="zb-field">
                <label for="bizArea">Where are your customers?</label>
                <input class="zb-input" id="bizArea" value="${esc(state.bizArea)}">
              </div>
              <div class="zb-field">
                <label for="bizSite">Website</label>
                <input class="zb-input" id="bizSite" value="${esc(state.bizSite)}">
              </div>
            </div>
            <button type="submit" class="zb-btn-primary">Save profile</button>
          </form>
          <div class="zb-card">
            <div class="zb-row" style="padding:0">
              <div class="zb-row-info">
                <div class="zb-row-title">Appearance</div>
                <div class="zb-row-sub">Switch between calm alabaster Light mode and warm charcoal Dark mode</div>
              </div>
              <button type="button" class="zb-btn-secondary" data-act="toggle-theme">${isDark ? "Switch to Light mode" : "Switch to Dark mode"}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    renderNav();
    const main = document.getElementById("zbMain");
    if (state.tab === "today") main.innerHTML = renderToday();
    else if (state.tab === "agents") main.innerHTML = renderAgents();
    else if (state.tab === "inbox") main.innerHTML = renderInbox();
    else if (state.tab === "email") main.innerHTML = renderEmail();
    else main.innerHTML = renderSettings();
    autoFitTextareas();
  }

  function toggleTheme() {
    const html = document.documentElement;
    const nextDark = html.getAttribute("data-theme") !== "dark";
    if (nextDark) html.setAttribute("data-theme", "dark");
    else html.removeAttribute("data-theme");
    document.getElementById("zbThemeLabel").textContent = nextDark ? "Light mode" : "Dark mode";
    render();
  }

  document.addEventListener("click", function (e) {
    const menu = document.getElementById("zbAcctMenu");
    const av = document.getElementById("zbAvatarBtn");
    if (e.target.closest("#zbAvatarBtn")) {
      menu.hidden = !menu.hidden;
      av.setAttribute("aria-expanded", String(!menu.hidden));
      return;
    }
    if (!e.target.closest("#zbAcctMenu")) {
      menu.hidden = true;
      av.setAttribute("aria-expanded", "false");
    }

    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      state.tab = navBtn.getAttribute("data-nav");
      state.showAddAgent = false;
      menu.hidden = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      render();
      return;
    }

    if (e.target.closest("#zbThemeToggle") || e.target.closest('[data-act="toggle-theme"]')) {
      menu.hidden = true;
      toggleTheme();
      return;
    }

    if (e.target.closest("#zbCheckNowTop") || e.target.closest('[data-act="check-all"]')) {
      const topBtn = document.getElementById("zbCheckNowTop");
      topBtn.classList.add("spinning");
      document.getElementById("zbStatusTxt").textContent = "Checking…";
      setTimeout(() => {
        topBtn.classList.remove("spinning");
        document.getElementById("zbStatusTxt").textContent = "Checked just now";
        state.agents.forEach(a => { a.checked = "Checked just now"; });
        render();
        toast("All " + state.agents.length + " AI Agents checked cleanly");
      }, 850);
      return;
    }

    const chkAg = e.target.closest("[data-check-agent]");
    if (chkAg) {
      const id = Number(chkAg.getAttribute("data-check-agent"));
      chkAg.classList.add("spinning");
      setTimeout(() => {
        const ag = state.agents.find(x => x.id === id);
        if (ag) ag.checked = "Checked just now";
        render();
        toast((ag ? ag.title : "AI Agent") + " checked just now");
      }, 750);
      return;
    }

    const rmAg = e.target.closest("[data-rm-agent]");
    if (rmAg) {
      const id = Number(rmAg.getAttribute("data-rm-agent"));
      state.agents = state.agents.filter(x => x.id !== id);
      render();
      toast("AI Agent removed");
      return;
    }

    const addModeBtn = e.target.closest("[data-addmode]");
    if (addModeBtn) {
      state.addMode = addModeBtn.getAttribute("data-addmode");
      render();
      return;
    }

    const actBtn = e.target.closest("[data-act]");
    if (actBtn) {
      const act = actBtn.getAttribute("data-act");
      const waiting = state.leads.filter(l => l.status === "NEW");
      if (act === "prev" && waiting.length) {
        state.leadIdx = (state.leadIdx - 1 + waiting.length) % waiting.length;
        render();
      } else if (act === "next" && waiting.length) {
        state.leadIdx = (state.leadIdx + 1) % waiting.length;
        render();
      } else if (act === "open-add-agent") {
        state.tab = "agents";
        state.showAddAgent = true;
        state.addMode = "auto";
        render();
      } else if (act === "toggle-add-agent") {
        state.showAddAgent = !state.showAddAgent;
        if (state.showAddAgent) state.addMode = "auto";
        render();
      } else if (act === "close-add-agent") {
        state.showAddAgent = false;
        render();
      } else if (act === "check-email") {
        toast("Inbox scanned — no missed inquiries");
      } else if (act === "disconnect-email") {
        state.emailConnected = false;
        state.emailProvider = "";
        render();
        toast("Inbox disconnected");
      }
      return;
    }

    const leadAct = e.target.closest("[data-lead-act]");
    if (leadAct) {
      const id = Number(leadAct.getAttribute("data-id"));
      const st = leadAct.getAttribute("data-lead-act");
      const lead = state.leads.find(x => x.id === id);
      if (lead) {
        lead.status = st;
        toast(st === "CONTACTED" ? "Reply approved & moved to Replied" : "Lead skipped");
        render();
      }
      return;
    }

    const copyBtn = e.target.closest("[data-copy-id]");
    if (copyBtn) {
      const id = Number(copyBtn.getAttribute("data-copy-id"));
      const lead = state.leads.find(x => x.id === id);
      if (lead && navigator.clipboard) navigator.clipboard.writeText(lead.draft).catch(() => {});
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied";
      setTimeout(() => { copyBtn.textContent = prev; }, 1300);
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.inboxFilter = filterBtn.getAttribute("data-filter");
      render();
      return;
    }

    const agTab = e.target.closest("[data-agtab]");
    if (agTab) {
      state.agentSubtab = agTab.getAttribute("data-agtab");
      render();
      return;
    }

    const connMail = e.target.closest("[data-connect-mail]");
    if (connMail) {
      state.emailConnected = true;
      state.emailProvider = connMail.getAttribute("data-connect-mail");
      render();
      toast(state.emailProvider + " connected cleanly");
      return;
    }

    if (e.target.closest("#zbBellBtn")) {
      toast("No unread alerts");
    } else if (e.target.closest("#zbSignOutBtn")) {
      menu.hidden = true;
      toast("Signed out (preview mode)");
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target && e.target.matches(".zb-reply-box textarea")) {
      const id = Number(e.target.getAttribute("data-draft-id"));
      const lead = state.leads.find(x => x.id === id);
      if (lead) lead.draft = e.target.value;
      autoFitTextareas();
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "zbAutoAgentForm") {
      e.preventDefault();
      const what = document.getElementById("autoWhat").value.trim();
      const area = document.getElementById("autoArea").value.trim();
      const site = document.getElementById("autoSite").value.trim();
      if (!what) return;
      state.bizName = what;
      state.bizArea = area;
      state.bizSite = site;
      const city = (area.split(",")[0] || "local").trim();
      const citySlug = city.toLowerCase().replace(/[^a-z0-9]+/g, "") || "local";
      const q = encodeURIComponent(what + (city ? " " + city : ""));
      const nowId = Date.now();
      const added = [
        {
          id: nowId + 1,
          platform: "reddit",
          title: "Reddit — " + what + (city ? " (" + city + ")" : ""),
          url: "https://www.reddit.com/search/?q=" + q + "&sort=new",
          checked: "Checked just now",
          prompt: "People asking for " + what + (area ? " in " + area : "")
        },
        {
          id: nowId + 2,
          platform: "craigslist",
          title: city + " Craigslist — " + what,
          url: "https://" + citySlug + ".craigslist.org/search/ggg?query=" + encodeURIComponent(what),
          checked: "Checked just now",
          prompt: "Local buyer requests for " + what + (area ? " near " + area : "")
        }
      ];
      if (site) {
        const cleanSite = site.startsWith("http") ? site : "https://" + site;
        added.push({
          id: nowId + 3,
          platform: "web",
          title: cleanSite.replace(/^https?:\/\/(www\.)?/, "").slice(0, 48),
          url: cleanSite,
          checked: "Checked just now",
          prompt: "Watch website pricing, packages, and service updates"
        });
      }
      state.agents = added.concat(state.agents);
      state.showAddAgent = false;
      render();
      toast("Auto-created " + added.length + " AI Agents & started live scan");
    } else if (e.target && e.target.id === "zbAddAgentForm") {
      e.preventDefault();
      const url = document.getElementById("agUrl").value.trim();
      const prompt = document.getElementById("agPrompt").value.trim();
      if (!url) return;
      const platform = url.includes("reddit") ? "reddit" : url.includes("facebook") ? "facebook" : url.includes("craigslist") ? "craigslist" : "web";
      const cleanTitle = url.replace(/^https?:\/\/(www\.)?/, "").slice(0, 48);
      state.agents.unshift({ id: Date.now(), platform, title: cleanTitle, url, checked: "Checked just now", prompt });
      state.showAddAgent = false;
      render();
      toast("AI Agent created & checked just now");
    } else if (e.target && e.target.id === "zbBizForm") {
      e.preventDefault();
      state.bizName = document.getElementById("bizName").value.trim();
      state.bizArea = document.getElementById("bizArea").value.trim();
      state.bizSite = document.getElementById("bizSite").value.trim();
      toast("Business profile saved");
    }
  });

  render();
})();
