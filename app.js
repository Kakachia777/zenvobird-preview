/* ==========================================================================
   Zenvobird — Full-Feature Simplified Focus App
   Includes: Focus Lead Queue + Screenshot Proof & Share Links + Pipeline
   Status + Smart Pitch + Review Replies + Follow-ups + Auto Post + CSV
   Export + Competitor Price Proof + Honest Receipts & Saved Logins +
   Own-Site Health & Ways to Improve + Starter Page Finder + Prompt Coach +
   Question of the Day (Business Memory) + Monday Market Brief + SMS/Digest
   + Real-Person Support + Starter/Growth/Pro Plans + Dark Mode & Mobile.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "zenvobird_focus_state_v4";

  const PLANS = {
    "24h": { id: "24h", name: "Starter", price: 20, hours: 24, nextText: "Next check 9:00 AM", shortTime: "9:00 AM" },
    "12h": { id: "12h", name: "Growth",  price: 30, hours: 12, nextText: "Next check 6:00 PM", shortTime: "6:00 PM" },
    "6h":  { id: "6h",  name: "Pro",     price: 40, hours: 6,  nextText: "Next check in 3h",   shortTime: "In 3h" }
  };

  function platformIcon(name, size) {
    const s = size || 16;
    const key = String(name || "web").toLowerCase();
    if (key.includes("facebook") || key === "fb") {
      return `<span class="plat-ico" title="Facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><circle cx="12" cy="12" r="10.5" fill="#1877F2"/><path d="M15.2 12.6l.4-2.6h-2.5V8.3c0-.7.35-1.4 1.48-1.4h1.14V4.7s-1.04-.18-2.03-.18c-2.07 0-3.42 1.25-3.42 3.52V10H8v2.6h2.27V19h2.83v-6.4h2.1z" fill="#fff"/></svg></span>`;
    }
    if (key.includes("nextdoor")) {
      return `<span class="plat-ico" title="Nextdoor" aria-label="Nextdoor"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><circle cx="12" cy="12" r="10.5" fill="#00B246"/><path d="M12 6.6L6.8 11h1.5v5.4h2.8v-3.2h1.8v3.2h2.8V11h1.5L12 6.6z" fill="#fff"/></svg></span>`;
    }
    if (key.includes("reddit")) {
      return `<span class="plat-ico" title="Reddit" aria-label="Reddit"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><circle cx="12" cy="12" r="10.5" fill="#FF4500"/><circle cx="15.8" cy="7.2" r="1.2" fill="#fff"/><path d="M12.3 9.5l.8-2.6 2.2.5" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="12" cy="13.8" rx="5.2" ry="3.5" fill="#fff"/><circle cx="10.2" cy="13.4" r="0.9" fill="#FF4500"/><circle cx="13.8" cy="13.4" r="0.9" fill="#FF4500"/><path d="M10.3 15.4c.55.45 1.15.65 1.7.65s1.15-.2 1.7-.65" stroke="#FF4500" stroke-width="1.1" stroke-linecap="round"/></svg></span>`;
    }
    if (key.includes("outlook")) {
      return `<span class="plat-ico" title="Outlook" aria-label="Outlook"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><rect x="2" y="4" width="20" height="16" rx="3" fill="#0078D4" fill-opacity="0.14"/><path d="M4 7.5L12 13L20 7.5" stroke="#0078D4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#0078D4" stroke-width="1.7"/></svg></span>`;
    }
    if (key.includes("gmail") || key.includes("email") || key.includes("mail")) {
      return `<span class="plat-ico" title="Email" aria-label="Email"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><rect x="2" y="4" width="20" height="16" rx="3" fill="#EA4335" fill-opacity="0.13"/><path d="M4 7.5L12 13L20 7.5" stroke="#EA4335" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#EA4335" stroke-width="1.7"/></svg></span>`;
    }
    if (key.includes("google")) {
      return `<span class="plat-ico" title="Google" aria-label="Google"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><path d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.47-1.66 4.3-5.27 4.3-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.8 0 3.01.77 3.7 1.43l2.52-2.43C16.77 4.1 14.68 3.2 12.17 3.2 7.2 3.2 3.2 7.2 3.2 12.17s4 8.97 8.97 8.97c5.18 0 8.62-3.64 8.62-8.77 0-.59-.06-1.04-.14-1.27z" fill="#4285F4"/></svg></span>`;
    }
    if (key.includes("yelp")) {
      return `<span class="plat-ico" title="Yelp" aria-label="Yelp"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"><circle cx="12" cy="12" r="10.5" fill="#D32323"/><path d="M12 6.8l1.4 3.6 3.8.3-2.9 2.5.9 3.7L12 15l-3.2 1.9.9-3.7-2.9-2.5 3.8-.3L12 6.8z" fill="#fff"/></svg></span>`;
    }
    return `<span class="plat-ico" title="Website" aria-label="Website"><svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 3.6 9A14 14 0 0 1 12 21a14 14 0 0 1-3.6-9A14 14 0 0 1 12 3z"/></svg></span>`;
  }

  function detectPlatformFromUrl(url, type) {
    const u = String(url || "").toLowerCase();
    if (u.includes("facebook.com")) return "Facebook";
    if (u.includes("nextdoor.com")) return "Nextdoor";
    if (u.includes("reddit.com")) return "Reddit";
    if (u.includes("google.com")) return "Google";
    if (u.includes("yelp.com")) return "Yelp";
    return type === "competitors" ? "web" : "web";
  }

  const I18N = {
    en: { nav_today: "Today", nav_messages: "Messages", nav_searches: "Searches", nav_settings: "Settings" },
    es: { nav_today: "Hoy", nav_messages: "Mensajes", nav_searches: "Búsquedas", nav_settings: "Ajustes" },
    fr: { nav_today: "Aujourd'hui", nav_messages: "Messages", nav_searches: "Recherches", nav_settings: "Paramètres" },
    de: { nav_today: "Heute", nav_messages: "Nachrichten", nav_searches: "Suchen", nav_settings: "Einstellungen" },
    pt: { nav_today: "Hoje", nav_messages: "Mensagens", nav_searches: "Buscas", nav_settings: "Ajustes" },
    it: { nav_today: "Oggi", nav_messages: "Messaggi", nav_searches: "Ricerche", nav_settings: "Impostazioni" }
  };

  const PRESETS = {
    detailing: {
      businessName: "Austin Shine Detailing",
      trade: "Mobile auto detailing",
      shortService: "detailing",
      location: "Austin, TX",
      city: "Austin",
      website: "austinshine.com",
      email: "johnathan@austinshine.com",
      tone: "Friendly, direct, and helpful. Mention we are fully mobile with our own water and power.",
      qday: "Do you offer weekend ceramic coating appointments?",
      memory: [
        "We bring our own deionized water and power to every job.",
        "Commercial fleet washing starts at $240 for up to 6 vans."
      ],
      siteHealth: {
        status: "Online (200 OK)",
        formStatus: "Contact form working",
        lastVerified: "Verified 8m ago",
        improvements: [
          {
            title: "Show starting price on your mobile homepage",
            detail: "2 of 3 watched Austin competitors display starting interior/exterior prices above the fold; adding yours reduces back-and-forth quotes."
          },
          {
            title: "Add an SUV / Pet Hair package line",
            detail: "6 of the 14 local asks Zenvobird caught this week specifically mentioned 3-row SUVs or dog hair removal."
          },
          {
            title: "Highlight weekend availability near your booking form",
            detail: "Most Facebook and Nextdoor leads asked for Saturday or Sunday morning slots."
          }
        ]
      },
      mondayBrief: {
        summary: "14 high-intent local requests caught this week across South Austin & Circle C — up 27% from last week.",
        competitorMove: "Capital Auto Spa lowered Full Detail from $220 to $195 (-$25) and added a free tire shine promo.",
        topAsks: "3-row SUV interior resets (5 asks), weekend mobile wash (4 asks), pet hair removal (3 asks), commercial fleet vans (2 asks).",
        opportunity: "2 contacted leads from 3 days ago haven't replied yet — 1 gentle follow-up is waiting in your queue."
      },
      starterPages: [
        { name: "Austin Car Enthusiasts Group", url: "facebook.com/groups/austincars", type: "leads", rule: "Detailing, ceramic coating, paint correction" },
        { name: "Yelp — Austin Auto Detailing Q&A", url: "yelp.com/austin-auto-detailing", type: "leads", rule: "Quote requests & questions" },
        { name: "Hill Country Detailing (Competitor)", url: "hillcountrydetailing.com/pricing", type: "competitors", rule: "Watch prices & new seasonal promos" }
      ],
      leads: [
        {
          id: "l1",
          kind: "Lead Reply",
          name: "Marcus Reed",
          initials: "MR",
          channel: "Facebook",
          sourceUrl: "facebook.com/groups/southaustin/posts/98412",
          shareToken: "zb-proof-m84a",
          caughtBecause: "Matched phrase \"mobile detailer\" + \"South Austin\"",
          time: "18m ago",
          pipeline: "New",
          quote: "Anyone know a good mobile detailer in South Austin this weekend?",
          draft: "Hi Marcus, I can head out to South Austin this Saturday morning. My mobile rig carries its own water and power — what time works best for you?",
          status: "queue"
        },
        {
          id: "l2",
          kind: "Smart Pitch",
          name: "Elena Vance · BrightPath Logistics",
          initials: "EV",
          channel: "Email",
          sourceUrl: "brightpathlogistics.example/contact",
          shareToken: "zb-proof-e22k",
          caughtBecause: "New South Congress fleet expansion · 6 Ford Transit vans",
          time: "36m ago",
          pipeline: "New",
          quote: "Local delivery fleet with 6 Ford Transit vans based near South Congress — verified operations email found.",
          draft: "Hi Elena, congrats on expanding your South Congress fleet! We're a mobile detailing crew here in Austin and handle bi-weekly on-site washes for 6 vans at $240/visit (water & power included). Would Tuesday morning work for a 5-minute quote?",
          status: "queue"
        },
        {
          id: "l3",
          kind: "Google Review",
          name: "Daniela Reyes · 5★ Google Review",
          initials: "DR",
          channel: "Google",
          sourceUrl: "google.com/maps/reviews/austin-shine",
          shareToken: "zb-proof-g51r",
          caughtBecause: "New 5-star review caught on your Google Business Profile",
          time: "55m ago",
          pipeline: "Won",
          quote: "Best interior detail I've had in Austin. Got coffee stains and dog hair completely out of our Highlander right in the driveway!",
          draft: "Thank you so much, Daniela! So glad we could get your Highlander looking fresh again right in your driveway. We appreciate the trust and look forward to seeing you next time!",
          status: "queue"
        },
        {
          id: "l4",
          kind: "Follow-up",
          name: "Chris Morales",
          initials: "CM",
          channel: "Nextdoor",
          sourceUrl: "nextdoor.com/p/circle-c-headlights",
          shareToken: "zb-proof-c19f",
          caughtBecause: "No reply after 3 days · Follow-up autopilot draft",
          time: "3d ago",
          pipeline: "Contacted",
          quote: "Need headlight restoration and a full exterior wash in Circle C.",
          draft: "Hey Chris — just checking back in before our weekend schedule fills up! Still happy to knock out both headlights and a full exterior wash in Circle C whenever is easiest for you.",
          status: "queue"
        },
        {
          id: "l5",
          kind: "Lead Reply",
          name: "Sarah Lin",
          initials: "SL",
          channel: "Nextdoor",
          sourceUrl: "nextdoor.com/p/oak-hill-suv-detail",
          shareToken: "zb-proof-s77n",
          caughtBecause: "Matched phrase \"interior detailing\" + \"SUV\"",
          time: "1h ago",
          pipeline: "New",
          quote: "Looking for a deep interior detail on a 3-row SUV before Monday. Kid spills everywhere!",
          draft: "Hi Sarah — we handle full 3-row SUV interior resets (including steam extraction) right in your driveway. We have an opening Sunday at 10 AM if that helps.",
          status: "queue"
        },
        {
          id: "l6",
          kind: "Lead Reply",
          name: "Hannah Park",
          initials: "HP",
          channel: "Email",
          sourceUrl: "reddit.com/r/Austin/comments/crv-lease",
          shareToken: "zb-proof-h31p",
          caughtBecause: "Matched phrase \"lease return\" + \"detail\"",
          time: "Yesterday",
          pipeline: "Won",
          quote: "Can you detail a lease return Honda CR-V before Friday afternoon?",
          draft: "Hi Hannah — yes, we specialize in lease-return turnarounds so you avoid dealer fees. I can fit you in Thursday morning right at your home or office.",
          status: "sent",
          sentAt: "Sent yesterday · 4:40 PM"
        },
        {
          id: "l7",
          kind: "Lead Reply",
          name: "Tyler Grant",
          initials: "TG",
          channel: "Facebook",
          sourceUrl: "facebook.com/groups/southaustin/posts/97901",
          shareToken: "zb-proof-t08g",
          caughtBecause: "Matched phrase \"dog hair\" + \"Outback\"",
          time: "2 days ago",
          pipeline: "Contacted",
          quote: "Looking for someone to clean dog hair out of a Subaru Outback this week.",
          draft: "Hey Tyler, pet hair removal is one of our most popular bookings. We can have your Outback spotless in about 2.5 hours — happy to send available slots!",
          status: "sent",
          sentAt: "Sent 2 days ago"
        },
        {
          id: "l8",
          kind: "Smart Pitch",
          name: "Oak Hill Property Mgmt",
          initials: "OH",
          channel: "Email",
          sourceUrl: "oakhillpm.example",
          shareToken: "zb-proof-o44m",
          caughtBecause: "Local fleet & executive resident perk partner",
          time: "3 days ago",
          pipeline: "Contacted",
          quote: "Local residential property group in Oak Hill — resident mobile detailing day pitch.",
          draft: "Hi team — we run monthly on-site mobile detailing days for Oak Hill apartments at zero cost to management. Happy to send a 1-page flyer if your residents might enjoy it!",
          status: "sent",
          sentAt: "Sent 3 days ago"
        }
      ],
      autoPosts: [
        {
          id: "ap1",
          platform: "Facebook",
          target: "South Austin Neighbors",
          schedule: "Scheduled · Tomorrow 9:30 AM",
          body: "2 mobile detailing spots left in South Austin this Saturday morning! We bring our own water and power right to your driveway — interiors, pet hair, and full washes. Drop a comment or message for quick pricing.",
          status: "pending"
        },
        {
          id: "ap2",
          platform: "Nextdoor",
          target: "Circle C & Oak Hill",
          schedule: "Scheduled · Sunday 8:00 AM",
          body: "Quick reminder from Austin Shine Detailing: we're in Circle C this weekend for SUV interior resets and foggy headlight restorations. Local, insured, and fully mobile — happy to quote right here.",
          status: "pending"
        }
      ],
      searches: [
        {
          id: "s1",
          type: "leads",
          name: "South Austin Neighbors",
          url: "facebook.com/groups/southaustin",
          rule: "Mobile detailing, interior clean, wash recommendations",
          summary: "3 leads caught this week · Checked 8m ago",
          receipt: "OK",
          coachTip: "Your last 3 caught leads mentioned \"pet hair\" and \"SUV\". Add those two phrases to catch 25% more local posts.",
          coachAdd: ", pet hair, 3-row SUV",
          active: true,
          history: ["Marcus Reed asked for a weekend mobile detailer (18m ago)", "Tyler Grant asked about pet hair removal (2d ago)"]
        },
        {
          id: "s2",
          type: "leads",
          name: "Circle C & Oak Hill Nextdoor",
          url: "nextdoor.com/austin-circle-c",
          rule: "SUV interior detailing, headlight restoration",
          summary: "2 leads caught this week · Checked 8m ago",
          receipt: "OK",
          active: true,
          history: ["Sarah Lin requested 3-row SUV interior reset (1h ago)", "Chris Morales asked for headlight restoration (3d ago)"]
        },
        {
          id: "s3",
          type: "leads",
          name: "Westlake Moms Private Group",
          url: "facebook.com/groups/westlakemoms",
          rule: "Car detailing, van cleanup, mobile wash",
          summary: "Needs your login — group is private (Honest receipt)",
          receipt: "LOGIN_REQUIRED",
          active: true,
          history: ["Receipt: Facebook returned a login wall — nothing skipped silently. Connect your Facebook session to start reading."]
        },
        {
          id: "s4",
          type: "leads",
          name: "r/Austin Local Requests",
          url: "reddit.com/r/Austin",
          rule: "Car detailing, ceramic coating, lease return",
          summary: "1 lead caught · Checked 8m ago",
          receipt: "OK",
          active: true,
          history: ["Hannah Park asked about lease-return detailing (Yesterday)"]
        },
        {
          id: "s5",
          type: "competitors",
          name: "Capital Auto Spa",
          url: "capitalautospa.com/pricing",
          rule: "Alert if Full Detail drops below $200",
          summary: "Full Detail dropped $25 ($220 → $195) · Prompt hit",
          priceAlert: true,
          beforeAfter: { service: "Full Detail", before: "$220", after: "$195", delta: "-$25" },
          whisper: "1 competitor price drop · Capital Auto Spa Full Detail $220 → $195",
          receipt: "OK",
          active: true,
          history: ["Today: Full Detail changed $220 → $195 (-$25) — matched your price rule", "Last week: Added free tire shine promo", "Reviews: 4.7★ (184 reviews)"]
        },
        {
          id: "s6",
          type: "competitors",
          name: "Austin Car Care",
          url: "austincarcare.com/services",
          rule: "Track pricing, hours & Google reviews",
          summary: "Prices unchanged · 4.9★ (+6 reviews this week)",
          receipt: "OK",
          active: true,
          history: ["Full Interior remains $185", "Hours unchanged (Mon–Sat 8am–6pm)", "Gained 6 new 5-star reviews this week"]
        },
        {
          id: "s7",
          type: "competitors",
          name: "Lone Star Mobile Wash",
          url: "lonestarmobilewash.com",
          rule: "Watch weekend promos & fleet pricing",
          summary: "Quiet — no changes · Checked 8m ago",
          receipt: "OK",
          active: true,
          history: ["Standard Full Detail remains $210", "Weekend surcharge unchanged ($20)"]
        }
      ]
    },
    hvac: {
      businessName: "Mile High Comfort HVAC",
      trade: "Residential HVAC repair & tune-ups",
      shortService: "HVAC help",
      location: "Denver, CO",
      city: "Denver",
      website: "milehighcomfort.com",
      email: "johnathan@milehighcomfort.com",
      tone: "Calm, trustworthy, and clear about same-day diagnostics with zero surprise fees.",
      qday: "Do you waive the $79 diagnostic fee if the homeowner moves ahead with repair?",
      memory: ["Licensed & insured techs across Denver metro.", "Flat $79 diagnostic applied toward repair."],
      siteHealth: {
        status: "Online (200 OK)",
        formStatus: "Emergency callback form working",
        lastVerified: "Verified just now",
        improvements: [
          { title: "Add same-day Wash Park & Littleton availability badge", detail: "Urgent no-heat posts convert fastest when homeowners see same-day service upfront." },
          { title: "Publish flat $89 tune-up checklist", detail: "Reddit homeowners specifically ask for transparent tune-ups without sales pressure." }
        ]
      },
      mondayBrief: {
        summary: "9 urgent furnace and tune-up requests caught across Denver this week.",
        competitorMove: "Front Range Heating dropped their Winter Tune-Up from $99 to $79 (-$20).",
        topAsks: "No-heat emergency diagnostics (4), honest tune-ups (3), second quotes on replacement (2).",
        opportunity: "Same-day diagnostic replies convert 3x faster than next-day quotes."
      },
      starterPages: [
        { name: "Denver Homeowners Facebook Group", url: "facebook.com/groups/denverhomeowners", type: "leads", rule: "Furnace repair, HVAC recommendations" },
        { name: "Summit Air & Heat (Competitor)", url: "summitairdenver.com/specials", type: "competitors", rule: "Watch tune-up promos" }
      ],
      leads: [
        {
          id: "h1", kind: "Lead Reply", name: "Rachel Alvarez", initials: "RA", channel: "Nextdoor",
          sourceUrl: "nextdoor.com/denver-wash-park/p/441", shareToken: "zb-proof-h11a",
          caughtBecause: "Matched \"furnace stopped\" + \"Wash Park\"", time: "14m ago", pipeline: "New",
          quote: "Our furnace stopped blowing warm air in Wash Park — anyone know an honest HVAC tech who can come today?",
          draft: "Hi Rachel, we have a licensed technician finishing near Wash Park this afternoon and can stop by today. Flat $79 diagnostic applied toward any repair — want me to reserve the 3 PM slot?",
          status: "queue"
        },
        {
          id: "h2", kind: "Lead Reply", name: "Greg Holloway", initials: "GH", channel: "Facebook",
          sourceUrl: "facebook.com/groups/littleton/posts/882", shareToken: "zb-proof-h22b",
          caughtBecause: "Matched \"second quote\" + \"furnace\"", time: "51m ago", pipeline: "New",
          quote: "Looking for a second quote on replacing a 15-year-old furnace + AC unit in Littleton.",
          draft: "Hi Greg, happy to give you a straightforward written second opinion in Littleton with side-by-side options and zero high-pressure sales. Tomorrow morning open?",
          status: "queue"
        },
        {
          id: "h3", kind: "Lead Reply", name: "Priya Nair", initials: "PN", channel: "Reddit",
          sourceUrl: "reddit.com/r/Denver/comments/tuneup", shareToken: "zb-proof-h33c",
          caughtBecause: "Matched \"furnace tune-up\" + \"Denver\"", time: "2h ago", pipeline: "New",
          quote: "Recommendations for an annual furnace tune-up in Denver that doesn't try to upsell a new system?",
          draft: "Hey Priya — we do a full 21-point safety tune-up for $89 with photos of everything checked and zero pushy upsells. Happy to share openings this week.",
          status: "queue"
        }
      ],
      autoPosts: [
        {
          id: "hap1", platform: "Nextdoor", target: "Wash Park & Littleton", schedule: "Scheduled · Tomorrow 8:00 AM",
          body: "Cold snap hitting Denver this weekend — Mile High Comfort has 3 open $89 21-point furnace safety tune-ups with zero upsell pressure. Comment or DM if you'd like one before temperatures drop.",
          status: "pending"
        }
      ],
      searches: [
        { id: "hs1", type: "leads", name: "Wash Park & Littleton Nextdoor", url: "nextdoor.com/denver-wash-park", rule: "Furnace repair, no heat", summary: "2 urgent leads today · Checked just now", receipt: "OK", active: true, history: ["Rachel Alvarez needs same-day furnace repair (14m ago)"] },
        { id: "hs2", type: "leads", name: "r/Denver Homeowners", url: "reddit.com/r/Denver", rule: "HVAC quote, furnace tune-up", summary: "1 lead caught · Checked just now", receipt: "OK", active: true, history: ["Priya Nair asked for honest tune-up recs (2h ago)"] },
        { id: "hs3", type: "competitors", name: "Front Range Heating & Air", url: "frontrangehvac.com/specials", rule: "Watch tune-up pricing", summary: "Winter Tune-Up dropped $20 ($99 → $79)", priceAlert: true, beforeAfter: { service: "Winter Tune-Up", before: "$99", after: "$79", delta: "-$20" }, whisper: "1 competitor price drop · Front Range Heating Tune-Up $99 → $79", receipt: "OK", active: true, history: ["Today: Winter Tune-Up changed $99 → $79 (-$20)"] }
      ]
    },
    roofing: {
      businessName: "Bayfront Roofing Co.",
      trade: "Residential roofing & storm repair",
      shortService: "roofing",
      location: "Tampa, FL",
      city: "Tampa",
      website: "bayfrontroofing.com",
      email: "johnathan@bayfrontroofing.com",
      tone: "Local, licensed, transparent — offer free photo inspections with zero obligation.",
      qday: "Do you provide same-day 4-point roof letters for Florida insurance renewals?",
      memory: ["Licensed Florida roofing contractor.", "Free photo roof inspections in Tampa Bay."],
      siteHealth: {
        status: "Online (200 OK)",
        formStatus: "Free inspection form working",
        lastVerified: "Verified just now",
        improvements: [
          { title: "Add insurance-renewal inspection callout", detail: "Homeowners in Seminole Heights and Carrollwood frequently need fast roof letters before policy renewal." }
        ]
      },
      mondayBrief: {
        summary: "11 storm-leak and insurance inspection requests caught across Tampa Bay this week.",
        competitorMove: "Suncoast Roof Pros launched a $500 off full replacement promo.",
        topAsks: "Ceiling leak checks after storms (6), insurance renewal letters (3), full shingle quotes (2).",
        opportunity: "Fast photo inspections same day close at the highest rate."
      },
      starterPages: [
        { name: "Tampa Bay Homeowners Group", url: "facebook.com/groups/tampahomeowners", type: "leads", rule: "Roof leak, storm repair, shingle quote" },
        { name: "Gulf Coast Roofers (Competitor)", url: "gulfcoastroofers.com/offers", type: "competitors", rule: "Watch replacement promos" }
      ],
      leads: [
        {
          id: "r1", kind: "Lead Reply", name: "David Chen", initials: "DC", channel: "Facebook",
          sourceUrl: "facebook.com/groups/southtampa/posts/512", shareToken: "zb-proof-r11",
          caughtBecause: "Matched \"ceiling stain\" + \"roof check\"", time: "22m ago", pipeline: "New",
          quote: "Noticed a small ceiling stain after last night's storm in South Tampa. Who do you trust for a fast roof check?",
          draft: "Hi David — we can inspect your roof in South Tampa today, take clear photos of the leak source, and give you an honest repair option at no charge. Want our afternoon window?",
          status: "queue"
        },
        {
          id: "r2", kind: "Lead Reply", name: "Melissa Ortiz", initials: "MO", channel: "Nextdoor",
          sourceUrl: "nextdoor.com/tampa/p/902", shareToken: "zb-proof-r22",
          caughtBecause: "Matched \"roof inspection\" + \"insurance\"", time: "1h ago", pipeline: "New",
          quote: "Insurance is asking for a roof inspection before renewal in Seminole Heights. Any local roofers?",
          draft: "Hi Melissa, we help Seminole Heights homeowners with insurance renewal inspections and clear written reports every week. Happy to stop by tomorrow morning.",
          status: "queue"
        },
        {
          id: "r3", kind: "Smart Pitch", name: "Brian Kowalski", initials: "BK", channel: "Email",
          sourceUrl: "carrollwood-hoa.example", shareToken: "zb-proof-r33",
          caughtBecause: "2,100 sq ft architectural shingle quote request", time: "2h ago", pipeline: "New",
          quote: "Requesting an estimate for a full architectural shingle replacement in Carrollwood.",
          draft: "Hi Brian, we'd be glad to measure and send an itemized architectural shingle quote in Carrollwood with warranty options. Does Thursday at 10 AM work?",
          status: "queue"
        }
      ],
      autoPosts: [
        {
          id: "rap1", platform: "Facebook", target: "South Tampa Neighbors", schedule: "Scheduled · Tomorrow 9:00 AM",
          body: "After last night's storm, Bayfront Roofing is doing free 15-minute photo roof checks in South Tampa so you know right away if a shingle lifted. Message us anytime!",
          status: "pending"
        }
      ],
      searches: [
        { id: "rs1", type: "leads", name: "South Tampa & Seminole Heights", url: "facebook.com/groups/southtampa", rule: "Roof leak, storm damage", summary: "2 leads caught today · Checked just now", receipt: "OK", active: true, history: ["David Chen spotted ceiling stain (22m ago)"] },
        { id: "rs2", type: "competitors", name: "Suncoast Roof Pros", url: "suncoastroofpros.com/offers", rule: "Watch inspection offers", summary: "New promo: $500 off replacement", priceAlert: true, beforeAfter: { service: "Replacement Promo", before: "None", after: "$500 off", delta: "New promo" }, whisper: "1 competitor update · Suncoast Roof Pros launched $500 off replacement", receipt: "OK", active: true, history: ["Today: Added $500 off replacement offer"] }
      ]
    }
  };

  function makeInitialState(presetKey) {
    const p = PRESETS[presetKey || "detailing"];
    return {
      view: "today",
      msgTab: "queue",
      msgChannel: "all",
      searchTab: "all",
      settingsTab: "business",
      focusIndex: 0,
      proofExpanded: false,
      theme: "light",
      lang: "en",
      plan: "24h",
      lastCheckedText: "Checked 8m ago",
      autoSend: false,
      autoSendDismissed: false,
      approvedThisSession: 0,
      inboxes: [], // empty until user connects Gmail or Outlook on first send or Settings
      inboxEmail: p.email,
      socialConnected: {
        facebook: true,
        nextdoor: false,
        reddit: false,
        google: true
      },
      notifications: {
        smsHot: true,
        smsWrap: false,
        dailyDigest: true
      },
      business: {
        name: p.businessName,
        trade: p.trade,
        shortService: p.shortService,
        location: p.location,
        city: p.city,
        website: p.website,
        tone: p.tone,
        logoDataUrl: null,
        memory: [...p.memory]
      },
      qday: { question: p.qday, dismissed: false, answered: false },
      siteHealth: JSON.parse(JSON.stringify(p.siteHealth)),
      mondayBrief: JSON.parse(JSON.stringify(p.mondayBrief)),
      starterPages: JSON.parse(JSON.stringify(p.starterPages)),
      leads: JSON.parse(JSON.stringify(p.leads)),
      autoPosts: JSON.parse(JSON.stringify(p.autoPosts)),
      searches: JSON.parse(JSON.stringify(p.searches)),
      alerts: [
        {
          id: "a1",
          title: p.searches.find((s) => s.priceAlert)?.summary || "Competitor price updated",
          meta: "Today · Competitors",
          unread: true,
          targetView: "searches",
          targetSearchTab: "competitors"
        },
        {
          id: "a2",
          title: `${p.leads.filter((l) => l.status === "queue").length} items waiting for your OK`,
          meta: "18m ago · Today",
          unread: true,
          targetView: "today"
        },
        {
          id: "a3",
          title: "1 private group needs your login to resume checks",
          meta: "Receipt · Searches",
          unread: false,
          targetView: "searches",
          targetSearchTab: "leads"
        }
      ],
      askRemaining: 3,
      askHistory: [
        {
          role: "assistant",
          text: `Hi Johnathan — ask me anything about your ${p.city} leads, competitors, or website health. You have 3 free questions on your trial.`
        }
      ]
    };
  }

  let state = loadState();
  let pendingSendLeadId = null;
  let pendingComposePayload = null;
  let pendingSiteSearchId = null;
  let selectedProvider = "gmail";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.business && Array.isArray(parsed.leads) && Array.isArray(parsed.inboxes)) {
          return parsed;
        }
      }
    } catch (_) {}
    return makeInitialState("detailing");
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initialsOf(name) {
    const parts = (name || "ZB").trim().split(/\s+/);
    return ((parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")).toUpperCase() || "ZB";
  }

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    const region = $("toastRegion");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 200ms ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function autoSizeTextarea(el) {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.max(66, el.scrollHeight) + "px";
  }

  function kindClass(kind) {
    if (kind === "Smart Pitch") return "kind-pill kind-pill-pitch";
    if (kind === "Google Review") return "kind-pill kind-pill-review";
    if (kind === "Follow-up") return "kind-pill kind-pill-followup";
    return "kind-pill";
  }

  function closeAllPopovers() {
    $("alertsPopover").hidden = true;
    $("profilePopover").hidden = true;
    $("alertsBellBtn").setAttribute("aria-expanded", "false");
    $("profileMenuBtn").setAttribute("aria-expanded", "false");
  }

  function openModal(id) {
    closeAllPopovers();
    const el = $(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.hidden = true;
  }

  /* ---------- Rendering ---------- */

  function applyThemeAndLang() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeColorMeta").setAttribute("content", state.theme === "dark" ? "#121316" : "#F7F6F3");
    $("menuDarkSwitch").classList.toggle("on", state.theme === "dark");
    $("settingsDarkToggle").checked = state.theme === "dark";

    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    $("menuLangSelect").value = state.lang;
    $("settingsLangSelect").value = state.lang;
  }

  function renderHeaderAndNav() {
    const queueCount = state.leads.filter((l) => l.status === "queue").length;
    const plan = PLANS[state.plan] || PLANS["24h"];

    const badge = $("badgeMessages");
    badge.textContent = String(queueCount);
    badge.hidden = queueCount === 0;

    const mBadge = $("mBadgeMessages");
    mBadge.textContent = String(queueCount);
    mBadge.hidden = queueCount === 0;

    const hasLoginReceipt = state.searches.some((s) => s.receipt === "LOGIN_REQUIRED");
    $("badgeSearchWarn").hidden = !hasLoginReceipt;

    $("topStatusText").textContent = plan.shortTime;
    $("statusCluster").title = `${state.lastCheckedText} · ${plan.nextText}`;
    $("menuBizName").textContent = state.business.name;
    $("menuPlanMeta").textContent = `${plan.name} · $${plan.price}/mo · ${plan.hours}h`;
    $("askQuotaPill").textContent = state.askRemaining > 0 ? `${state.askRemaining} free` : "Upgrade";

    const av = $("headerAvatar");
    if (state.business.logoDataUrl) {
      av.innerHTML = `<img src="${esc(state.business.logoDataUrl)}" alt="Business logo" />`;
    } else {
      av.textContent = "J";
    }

    const unread = state.alerts.some((a) => a.unread);
    $("alertsUnreadDot").hidden = !unread;
    renderAlertsList();

    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === state.view);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      const isCurrent = sec.id === "view-" + state.view;
      sec.hidden = !isCurrent;
      sec.classList.toggle("active", isCurrent);
    });
  }

  function renderAlertsList() {
    const wrap = $("alertsList");
    if (!state.alerts.length) {
      wrap.innerHTML = `<div class="alert-item"><span class="alert-item-meta">No new alerts.</span></div>`;
      return;
    }
    wrap.innerHTML = state.alerts
      .map(
        (a) => `
      <button type="button" class="alert-item ${a.unread ? "unread" : ""}" data-alert-id="${esc(a.id)}">
        <span class="alert-item-title">${esc(a.title)}</span>
        <span class="alert-item-meta">${esc(a.meta)}</span>
      </button>`
      )
      .join("");

    wrap.querySelectorAll(".alert-item[data-alert-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.alerts.find((x) => x.id === btn.getAttribute("data-alert-id"));
        if (item) {
          item.unread = false;
          if (item.targetSearchTab) state.searchTab = item.targetSearchTab;
          state.view = item.targetView || "today";
          saveState();
          closeAllPopovers();
          renderAll();
        }
      });
    });
  }

  function renderToday() {
    const queue = state.leads.filter((l) => l.status === "queue");
    const sentCount = state.leads.filter((l) => l.status === "sent").length;
    const plan = PLANS[state.plan] || PLANS["24h"];

    if (state.focusIndex >= queue.length) {
      state.focusIndex = Math.max(0, queue.length - 1);
    }

    const heading = $("todayHeading");
    const sub = $("todaySubtitle");
    const slot = $("focusCardSlot");

    if (queue.length > 0) {
      heading.textContent = `${queue.length} ${queue.length === 1 ? "lead" : "leads"} near ${state.business.city} today`;
      sub.hidden = true;

      const lead = queue[state.focusIndex];
      const shortKind = lead.kind === "Lead Reply" ? "Reply" : lead.kind === "Google Review" ? "Review" : lead.kind === "Smart Pitch" ? "Pitch" : (lead.kind || "Reply");
      slot.innerHTML = `
        <article class="focus-card" id="activeFocusCard" data-lead-id="${esc(lead.id)}">
          <div class="lead-meta-row">
            <div class="lead-person">
              <span class="lead-avatar">${esc(lead.initials || initialsOf(lead.name))}</span>
              <span class="lead-byline">
                <strong>${esc(lead.name)}</strong>
                ${platformIcon(lead.channel, 16)}
                <span class="meta-time">${esc(lead.time.replace(" ago", ""))}</span>
              </span>
            </div>
            <div class="lead-right-tags">
              <span class="${kindClass(lead.kind)}">${esc(shortKind)}</span>
              <select class="status-mini-select" id="focusPipelineSelect" aria-label="Lead status">
                ${["New", "Contacted", "Won", "Lost"].map((st) => `<option value="${st}" ${lead.pipeline === st ? "selected" : ""}>${st}</option>`).join("")}
              </select>
            </div>
          </div>

          <p class="lead-quote">&ldquo;${esc(lead.quote)}&rdquo;</p>

          <div class="proof-toggle-row">
            <button type="button" class="proof-toggle-btn" id="toggleProofBtn" aria-expanded="${String(!!state.proofExpanded)}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M21 15l-5-5L5 19"/></svg>
              <span>${state.proofExpanded ? "Hide proof" : "Proof"}</span>
            </button>
            <button type="button" class="proof-toggle-btn" id="quickShareProofBtn" aria-label="Copy proof link" title="Copy proof link">
              <svg viewBox="0 0 24 24" width="13.5" height="13.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            </button>
          </div>

          <div class="proof-panel" id="focusProofPanel" ${state.proofExpanded ? "" : "hidden"}>
            <div class="proof-shot-head">
              <span class="proof-shot-badge">&#10003; Captured</span>
              <span class="lead-byline">${platformIcon(lead.channel, 14)} <span>${esc(lead.time)}</span></span>
            </div>
            <div class="proof-shot-frame">
              &ldquo;${esc(lead.quote)}&rdquo;
              <div style="margin-top:6px;font-size:12px;color:var(--ink-muted)">${esc(lead.caughtBecause || "Matched active search")}</div>
            </div>
            <div class="proof-shot-foot">
              <span>${esc(lead.sourceUrl || "Verified source")}</span>
              <span class="proof-shot-actions">
                <button type="button" class="quiet-link-primary" id="copyProofLinkBtn">Copy link</button>
              </span>
            </div>
          </div>

          <div class="card-hairline"></div>

          <label class="reply-label" for="focusReplyInput">Reply</label>
          <textarea id="focusReplyInput" class="reply-editable" rows="2">${esc(lead.draft)}</textarea>

          <div class="focus-actions">
            <div class="focus-actions-left">
              <button type="button" class="btn btn-primary" id="focusSendBtn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                <span>Send</span>
              </button>
              <button type="button" class="btn btn-ghost" id="focusSkipBtn">Skip</button>
            </div>

            <div class="stepper" aria-label="Lead navigation">
              <button type="button" class="step-arrow" id="focusPrevBtn" ${state.focusIndex === 0 ? "disabled" : ""} aria-label="Previous">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <span>${state.focusIndex + 1} / ${queue.length}</span>
              <button type="button" class="step-arrow" id="focusNextBtn" ${state.focusIndex >= queue.length - 1 ? "disabled" : ""} aria-label="Next">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>
        </article>
      `;

      const ta = $("focusReplyInput");
      autoSizeTextarea(ta);
      ta.addEventListener("input", () => {
        lead.draft = ta.value;
        autoSizeTextarea(ta);
        saveState();
      });

      $("focusPipelineSelect").addEventListener("change", (e) => {
        lead.pipeline = e.target.value;
        saveState();
        showToast(`${lead.name} · ${lead.pipeline}`);
      });

      $("toggleProofBtn").addEventListener("click", () => {
        state.proofExpanded = !state.proofExpanded;
        renderToday();
      });

      const copyProof = () => {
        const shareUrl = `https://app.zenvobird.com/share/${lead.shareToken || "proof"}`;
        navigator.clipboard?.writeText(shareUrl).catch(() => {});
        showToast("Proof link copied");
      };
      $("quickShareProofBtn")?.addEventListener("click", copyProof);
      $("copyProofLinkBtn")?.addEventListener("click", copyProof);

      $("focusSendBtn").addEventListener("click", () => handleSendLead(lead.id, true));
      $("focusSkipBtn").addEventListener("click", () => handleSkipLead(lead.id, true));
      $("focusPrevBtn").addEventListener("click", () => {
        if (state.focusIndex > 0) {
          state.focusIndex -= 1;
          state.proofExpanded = false;
          saveState();
          renderToday();
        }
      });
      $("focusNextBtn").addEventListener("click", () => {
        if (state.focusIndex < queue.length - 1) {
          state.focusIndex += 1;
          state.proofExpanded = false;
          saveState();
          renderToday();
        }
      });
    } else {
      heading.textContent = `All caught up in ${state.business.city}`;
      sub.hidden = false;
      sub.textContent = `${plan.nextText} · ${sentCount} sent`;

      slot.innerHTML = `
        <div class="caught-up-card">
          <div class="caught-up-check" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2>Nothing waiting</h2>
          <p>We'll watch your searches and let you know as soon as someone asks.</p>
          <div class="caught-up-actions">
            <button type="button" class="btn btn-primary btn-sm" id="caughtUpCheckBtn">Check now</button>
            <button type="button" class="btn btn-secondary btn-sm" id="caughtUpSentBtn">Sent (${sentCount})</button>
          </div>
        </div>
      `;

      $("caughtUpCheckBtn").addEventListener("click", () => runManualCheck(true));
      $("caughtUpSentBtn").addEventListener("click", () => {
        state.view = "messages";
        state.msgTab = "sent";
        saveState();
        renderAll();
      });
    }

    const showOffer = state.approvedThisSession >= 2 && !state.autoSend && !state.autoSendDismissed;
    $("todayAutoSendPrompt").hidden = !showOffer;
    $("approvedCountInline").textContent = String(state.approvedThisSession);

    const compAlert = state.searches.find((s) => s.type === "competitors" && s.priceAlert) ||
                      state.searches.find((s) => s.type === "competitors");
    $("competitorWhisperBtn").hidden = !compAlert;
    if (compAlert) {
      $("competitorWhisperText").textContent = compAlert.beforeAfter
        ? `${compAlert.name} · ${compAlert.beforeAfter.before} → ${compAlert.beforeAfter.after}`
        : `${compAlert.name} · ${compAlert.summary}`;
    }

    $("qdayWhisperWrap").hidden = Boolean(state.qday.dismissed || state.qday.answered);
    $("qdayWhisperText").textContent = state.qday.question;

    $("briefWhisperText").textContent = `Weekly brief · ${state.mondayBrief.summary.split("—")[0].trim()}`;
  }

  function renderMessages() {
    const queue = state.leads.filter((l) => l.status === "queue");
    const pendingPosts = state.autoPosts.filter((p) => p.status === "pending");
    const sent = state.leads.filter((l) => l.status === "sent");
    const skipped = state.leads.filter((l) => l.status === "skipped");

    $("countMsgQueue").textContent = String(queue.length);
    $("countMsgAutoPost").textContent = String(pendingPosts.length);
    $("countMsgSent").textContent = String(sent.length);
    $("countMsgSkipped").textContent = String(skipped.length);
    $("autoSendToggle").checked = state.autoSend;

    // Platform Icon Filter Strip (icons instead of words!)
    const filterBar = $("channelFilterBar");
    filterBar.hidden = state.msgTab === "autopost";
    const filterItems = [
      { id: "all", label: "All", content: "All" },
      { id: "Email", label: "Email", content: platformIcon("Email", 15) },
      { id: "Facebook", label: "Facebook", content: platformIcon("Facebook", 15) },
      { id: "Nextdoor", label: "Nextdoor", content: platformIcon("Nextdoor", 15) },
      { id: "Reddit", label: "Reddit", content: platformIcon("Reddit", 15) },
      { id: "Google", label: "Google", content: platformIcon("Google", 15) }
    ];
    filterBar.innerHTML = filterItems
      .map((f) => `<button type="button" class="plat-filter-btn ${state.msgChannel === f.id ? "active" : ""}" data-plat-filter="${f.id}" aria-label="${f.label}" title="${f.label}">${f.content}</button>`)
      .join("");
    filterBar.querySelectorAll("[data-plat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.msgChannel = btn.getAttribute("data-plat-filter");
        saveState();
        renderMessages();
      });
    });

    document.querySelectorAll("[data-msg-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-msg-tab") === state.msgTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const showOffer = state.approvedThisSession >= 2 && !state.autoSend && !state.autoSendDismissed;
    $("messagesAutoSendPrompt").hidden = !showOffer;

    const container = $("messagesList");

    if (state.msgTab === "autopost") {
      if (!state.autoPosts.length) {
        container.innerHTML = `<div class="empty-note">No scheduled Auto Posts right now.</div>`;
        return;
      }
      container.innerHTML = state.autoPosts
        .map((p) => `
          <article class="msg-card">
            <div class="lead-meta-row">
              <div class="lead-person">
                <span class="plat-ico-wrap">${platformIcon(p.platform, 18)}</span>
                <span class="lead-byline"><strong>${esc(p.target)}</strong></span>
              </div>
              <span class="${p.status === "posted" ? "sent-tag" : "kind-pill"}">${esc(p.status === "posted" ? "Posted ✓" : p.schedule.replace("Scheduled · ", ""))}</span>
            </div>
            <label class="reply-label" for="apBody-${esc(p.id)}">Post</label>
            <textarea id="apBody-${esc(p.id)}" class="reply-editable ap-ta" rows="2">${esc(p.body)}</textarea>
            ${p.status === "pending" ? `
              <div class="msg-card-actions">
                <div class="msg-card-btns">
                  <button type="button" class="btn btn-primary btn-sm" data-ap-post="${esc(p.id)}">Post now</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-ap-skip="${esc(p.id)}">Skip</button>
                </div>
                <span class="field-hint">Max 3/day</span>
              </div>` : ""}
          </article>
        `).join("");

      container.querySelectorAll(".ap-ta").forEach((ta) => {
        autoSizeTextarea(ta);
        ta.addEventListener("input", () => {
          const item = state.autoPosts.find((x) => x.id === ta.id.replace("apBody-", ""));
          if (item) { item.body = ta.value; saveState(); }
          autoSizeTextarea(ta);
        });
      });
      container.querySelectorAll("[data-ap-post]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = state.autoPosts.find((x) => x.id === btn.getAttribute("data-ap-post"));
          if (item) {
            item.status = "posted";
            saveState();
            renderMessages();
            showToast(`Posted to ${item.target}`);
          }
        });
      });
      container.querySelectorAll("[data-ap-skip]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.autoPosts = state.autoPosts.filter((x) => x.id !== btn.getAttribute("data-ap-skip"));
          saveState();
          renderMessages();
          showToast("Skipped");
        });
      });
      return;
    }

    const list = state.leads.filter((l) => {
      if (l.status !== state.msgTab) return false;
      if (state.msgChannel !== "all" && l.channel !== state.msgChannel) return false;
      return true;
    });

    if (!list.length) {
      const emptyCopy =
        state.msgTab === "queue"
          ? "Nothing waiting."
          : state.msgTab === "sent"
          ? "No sent messages here."
          : "No skipped items.";
      container.innerHTML = `<div class="empty-note">${esc(emptyCopy)}</div>`;
      return;
    }

    container.innerHTML = list
      .map((l) => {
        const shortKind = l.kind === "Lead Reply" ? "Reply" : l.kind === "Google Review" ? "Review" : l.kind === "Smart Pitch" ? "Pitch" : (l.kind || "Reply");
        if (state.msgTab === "queue") {
          return `
            <article class="msg-card">
              <div class="lead-meta-row">
                <div class="lead-person">
                  <span class="lead-avatar">${esc(l.initials || initialsOf(l.name))}</span>
                  <span class="lead-byline">
                    <strong>${esc(l.name)}</strong>
                    ${platformIcon(l.channel, 16)}
                    <span class="meta-time">${esc(l.time.replace(" ago", ""))}</span>
                  </span>
                </div>
                <span class="${kindClass(l.kind)}">${esc(shortKind)}</span>
              </div>
              <p class="msg-quote">&ldquo;${esc(l.quote)}&rdquo;</p>
              <div class="msg-draft-box">
                <label class="reply-label" for="msgDraft-${esc(l.id)}">Reply</label>
                <textarea id="msgDraft-${esc(l.id)}" class="reply-editable msg-draft-ta" rows="2">${esc(l.draft)}</textarea>
              </div>
              <div class="msg-card-actions">
                <div class="msg-card-btns">
                  <button type="button" class="btn btn-primary btn-sm" data-send-id="${esc(l.id)}">Send</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-skip-id="${esc(l.id)}">Skip</button>
                </div>
                <button type="button" class="icon-btn icon-btn-sm" data-share-proof="${esc(l.shareToken)}" aria-label="Copy proof link" title="Copy proof link">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                </button>
              </div>
            </article>
          `;
        }
        if (state.msgTab === "sent") {
          return `
            <article class="msg-card">
              <div class="lead-meta-row">
                <div class="lead-person">
                  <span class="lead-avatar">${esc(l.initials || initialsOf(l.name))}</span>
                  <span class="lead-byline">
                    <strong>${esc(l.name)}</strong>
                    ${platformIcon(l.channel, 16)}
                  </span>
                </div>
                <div class="lead-right-tags">
                  <select class="status-mini-select" data-sent-pipeline="${esc(l.id)}" aria-label="Lead status">
                    ${["Contacted", "Won", "Lost"].map((st) => `<option value="${st}" ${l.pipeline === st ? "selected" : ""}>${st}</option>`).join("")}
                  </select>
                  <span class="sent-tag">${esc(l.sentAt || "Sent")}</span>
                </div>
              </div>
              <p class="msg-quote">&ldquo;${esc(l.quote)}&rdquo;</p>
              <div class="msg-draft-box">
                <p style="margin:0;font-size:14px;color:var(--ink-secondary)">${esc(l.draft)}</p>
              </div>
            </article>
          `;
        }
        return `
          <article class="msg-card">
            <div class="lead-meta-row">
              <div class="lead-person">
                <span class="lead-avatar">${esc(l.initials || initialsOf(l.name))}</span>
                <span class="lead-byline">
                  <strong>${esc(l.name)}</strong>
                  ${platformIcon(l.channel, 16)}
                  <span class="meta-time">${esc(l.time.replace(" ago", ""))}</span>
                </span>
              </div>
              <button type="button" class="quiet-link-primary" data-restore-id="${esc(l.id)}">Restore</button>
            </div>
            <p class="msg-quote">&ldquo;${esc(l.quote)}&rdquo;</p>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".msg-draft-ta").forEach((ta) => {
      autoSizeTextarea(ta);
      ta.addEventListener("input", () => {
        const lead = state.leads.find((x) => x.id === ta.id.replace("msgDraft-", ""));
        if (lead) { lead.draft = ta.value; saveState(); }
        autoSizeTextarea(ta);
      });
    });

    container.querySelectorAll("[data-send-id]").forEach((btn) => {
      btn.addEventListener("click", () => handleSendLead(btn.getAttribute("data-send-id"), false));
    });
    container.querySelectorAll("[data-skip-id]").forEach((btn) => {
      btn.addEventListener("click", () => handleSkipLead(btn.getAttribute("data-skip-id"), false));
    });
    container.querySelectorAll("[data-share-proof]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tok = btn.getAttribute("data-share-proof");
        navigator.clipboard?.writeText(`https://app.zenvobird.com/share/${tok}`).catch(() => {});
        showToast("Proof link copied");
      });
    });
    container.querySelectorAll("[data-sent-pipeline]").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const lead = state.leads.find((x) => x.id === sel.getAttribute("data-sent-pipeline"));
        if (lead) {
          lead.pipeline = e.target.value;
          saveState();
          showToast(`${lead.name} · ${lead.pipeline}`);
        }
      });
    });
    container.querySelectorAll("[data-restore-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = state.leads.find((x) => x.id === btn.getAttribute("data-restore-id"));
        if (lead) {
          lead.status = "queue";
          saveState();
          renderAll();
          showToast(`Restored ${lead.name}`);
        }
      });
    });
  }

  function renderSearches() {
    const plan = PLANS[state.plan] || PLANS["24h"];
    const activeTotal = state.searches.filter((s) => s.active).length;
    $("searchesCadenceSub").textContent = `${activeTotal} / 100 · ${plan.hours}h`;
    $("addSearchPlanNote").textContent = `Every ${plan.hours}h on ${plan.name}`;

    const leadsCount = state.searches.filter((s) => s.type === "leads").length;
    const compCount = state.searches.filter((s) => s.type === "competitors").length;
    $("countSearchAll").textContent = String(state.searches.length);
    $("countSearchLeads").textContent = String(leadsCount);
    $("countSearchComp").textContent = String(compCount);

    document.querySelectorAll("[data-search-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-search-tab") === state.searchTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    $("searchFilterInput").hidden = state.searchTab === "mysite";
    const slot = $("searchesContentSlot");

    if (state.searchTab === "mysite") {
      const h = state.siteHealth;
      slot.innerHTML = `
        <div class="site-health-grid">
          <div class="health-tile">
            <div class="health-tile-label">Website</div>
            <div class="health-tile-val"><span class="status-dot"></span>${esc(h.status)}</div>
            <div class="health-tile-sub">${esc(state.business.website)}</div>
          </div>
          <div class="health-tile">
            <div class="health-tile-label">Contact form</div>
            <div class="health-tile-val"><span class="status-dot"></span>${esc(h.formStatus)}</div>
            <div class="health-tile-sub">${esc(h.lastVerified)}</div>
          </div>
          <div class="health-tile">
            <div class="health-tile-label">Rivals</div>
            <div class="health-tile-val">${compCount} watched</div>
            <div class="health-tile-sub">${h.improvements.length} quick wins</div>
          </div>
        </div>

        <div class="surface-card">
          <div class="group-label">Ways to improve</div>
          <ul class="improve-list">
            ${h.improvements.map((imp) => `<li><strong>${esc(imp.title)}</strong><span>${esc(imp.detail)}</span></li>`).join("")}
          </ul>
        </div>
      `;
      return;
    }

    const query = ($("searchFilterInput").value || "").trim().toLowerCase();
    const filtered = state.searches.filter((s) => {
      if (state.searchTab !== "all" && s.type !== state.searchTab) return false;
      if (query && !(s.name + " " + s.url + " " + s.summary).toLowerCase().includes(query)) return false;
      return true;
    });

    if (!filtered.length) {
      slot.innerHTML = `<div class="empty-note">No matching searches.</div>`;
      return;
    }

    slot.innerHTML = `
      <div class="list-surface">
        ${filtered
          .map((s) => {
            const needsLogin = s.receipt === "LOGIN_REQUIRED";
            const dotCls = !s.active ? "search-plat-dot paused" : needsLogin || s.priceAlert ? "search-plat-dot warn" : "search-plat-dot";
            const plat = detectPlatformFromUrl(s.url, s.type);
            const shortSummary = needsLogin
              ? "Login needed"
              : s.beforeAfter
              ? `${s.beforeAfter.service}: ${s.beforeAfter.before} → ${s.beforeAfter.after}`
              : s.summary.replace(" · Checked 8m ago", "").replace(" · Checked just now", "");
            return `
            <div class="search-row">
              <div class="search-row-main" data-open-search="${esc(s.id)}">
                <span class="search-plat-col">
                  ${platformIcon(plat, 16)}
                  <span class="${dotCls}" aria-hidden="true"></span>
                </span>
                <div class="search-row-text">
                  <div class="search-row-title">
                    <span>${esc(s.name)}</span>
                  </div>
                  <div class="search-row-sub">
                    ${needsLogin ? `<span class="receipt-login">${esc(shortSummary)}</span>` : s.priceAlert ? `<span class="price-drop">${esc(shortSummary)}</span>` : esc(shortSummary)}
                  </div>
                </div>
              </div>
              <div class="search-row-actions">
                ${needsLogin
                  ? `<button type="button" class="btn btn-primary btn-sm" data-connect-site="${esc(s.id)}">Connect</button>`
                  : `<button type="button" class="icon-btn icon-btn-sm" data-check-search="${esc(s.id)}" aria-label="Check now" title="Check now"><svg class="check-spin-ico" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg></button>`}
                <button type="button" class="icon-btn icon-btn-sm row-chevron" data-open-search="${esc(s.id)}" aria-label="Details" title="Details">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            </div>`;
          })
          .join("")}
      </div>
    `;

    slot.querySelectorAll("[data-open-search]").forEach((el) => {
      el.addEventListener("click", () => openSearchDrawer(el.getAttribute("data-open-search")));
    });
    slot.querySelectorAll("[data-connect-site]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        pendingSiteSearchId = btn.getAttribute("data-connect-site");
        const s = state.searches.find((x) => x.id === pendingSiteSearchId);
        if (s) {
          $("connectSiteTitle").textContent = `Connect ${s.name}`;
          $("connectSiteDesc").textContent = `${s.url} requires sign-in. Sign in once — we store only session cookies.`;
          openModal("connectSiteModal");
        }
      });
    });
    slot.querySelectorAll("[data-check-search]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const s = state.searches.find((x) => x.id === btn.getAttribute("data-check-search"));
        if (!s) return;
        btn.disabled = true;
        btn.classList.add("spinning");
        setTimeout(() => {
          btn.classList.remove("spinning");
          btn.disabled = false;
          state.lastCheckedText = "Checked just now";
          saveState();
          renderAll();
          showToast(`Checked ${s.name}`);
        }, 600);
      });
    });
  }

  function openSearchDrawer(id) {
    const s = state.searches.find((x) => x.id === id);
    if (!s) return;
    $("searchDrawerTitle").textContent = s.name;
    $("searchDrawerSub").textContent = s.url;

    const beforeAfterHtml = s.beforeAfter
      ? `
      <div class="detail-block">
        <span class="field-label">Before &amp; after price proof</span>
        <div class="proof-shot-frame">
          <strong>${esc(s.beforeAfter.service)}</strong>: ${esc(s.beforeAfter.before)} &rarr; <strong>${esc(s.beforeAfter.after)}</strong> (${esc(s.beforeAfter.delta)})
        </div>
      </div>`
      : "";

    const coachHtml = s.coachTip
      ? `
      <div class="coach-card">
        <strong>Prompt coach suggestion</strong>
        <span>${esc(s.coachTip)}</span>
        <div>
          <button type="button" class="btn btn-primary btn-sm" id="applyCoachBtn">Apply suggestion</button>
        </div>
      </div>`
      : "";

    const historyItems = (s.history || []).map((h) => `<li>${esc(h)}</li>`).join("");
    $("searchDrawerBody").innerHTML = `
      <div class="detail-block">
        <span class="field-label">Honest receipt</span>
        <span class="field-hint">${s.receipt === "LOGIN_REQUIRED" ? "Waiting for login — page requires sign-in." : s.active ? "Working cleanly — checked on schedule." : "Paused"}</span>
      </div>
      <div class="detail-block">
        <span class="field-label">What Zenvobird watches for</span>
        <span class="field-hint">${esc(s.rule)}</span>
      </div>
      ${beforeAfterHtml}
      ${coachHtml}
      <div class="detail-block">
        <span class="field-label">Recent activity</span>
        <ul class="detail-list">${historyItems || "<li>No recent changes logged yet.</li>"}</ul>
      </div>
      <div class="drawer-actions">
        ${s.receipt === "LOGIN_REQUIRED" ? `<button type="button" class="btn btn-primary btn-sm" id="drawerConnectSiteBtn">Connect login</button>` : ""}
        <button type="button" class="btn btn-secondary btn-sm" id="drawerToggleActiveBtn">${s.active ? "Pause search" : "Resume search"}</button>
        <button type="button" class="btn btn-danger btn-sm" id="drawerDeleteSearchBtn">Remove</button>
      </div>
    `;

    $("applyCoachBtn")?.addEventListener("click", () => {
      s.rule = s.rule + (s.coachAdd || "");
      s.coachTip = null;
      saveState();
      openSearchDrawer(id);
      showToast("Prompt updated with coach suggestion");
    });
    $("drawerConnectSiteBtn")?.addEventListener("click", () => {
      $("searchDrawerBackdrop").hidden = true;
      pendingSiteSearchId = s.id;
      $("connectSiteTitle").textContent = `Connect ${s.name}`;
      openModal("connectSiteModal");
    });
    $("drawerToggleActiveBtn").addEventListener("click", () => {
      s.active = !s.active;
      saveState();
      renderSearches();
      openSearchDrawer(id);
      showToast(s.active ? `Resumed ${s.name}` : `Paused ${s.name}`);
    });
    $("drawerDeleteSearchBtn").addEventListener("click", () => {
      state.searches = state.searches.filter((x) => x.id !== id);
      $("searchDrawerBackdrop").hidden = true;
      saveState();
      renderAll();
      showToast(`Removed ${s.name}`);
    });

    $("searchDrawerBackdrop").hidden = false;
  }

  function renderStarterPagesList() {
    $("starterAreaLabel").textContent = state.business.location;
    const wrap = $("starterList");
    wrap.innerHTML = state.starterPages
      .map((sp, idx) => {
        const added = state.searches.some((s) => s.url === sp.url);
        return `
        <div class="starter-row">
          <div>
            <strong>${esc(sp.name)}</strong>
            <span>${esc(sp.url)} &middot; ${sp.type === "competitors" ? "Competitor" : "Lead source"}</span>
          </div>
          <button type="button" class="btn ${added ? "btn-ghost" : "btn-primary"} btn-sm" data-add-starter="${idx}" ${added ? "disabled" : ""}>
            ${added ? "Added ✓" : "Add"}
          </button>
        </div>`;
      })
      .join("");

    wrap.querySelectorAll("[data-add-starter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sp = state.starterPages[Number(btn.getAttribute("data-add-starter"))];
        if (!sp) return;
        state.searches.unshift({
          id: "sp" + Date.now(),
          type: sp.type,
          name: sp.name,
          url: sp.url,
          rule: sp.rule,
          summary: "Verified starter page · Checked just now",
          receipt: "OK",
          active: true,
          history: ["Added from Agent Starter Pages — verified readable"]
        });
        saveState();
        renderStarterPagesList();
        renderAll();
        showToast(`Added ${sp.name}`);
      });
    });
  }

  function renderBriefDrawer() {
    const b = state.mondayBrief;
    $("briefDrawerSub").textContent = `Weekly rollup for ${state.business.name} · ${state.business.location}`;
    $("briefDrawerBody").innerHTML = `
      <div class="detail-block">
        <span class="field-label">Demand this week</span>
        <div class="proof-shot-frame">${esc(b.summary)}</div>
      </div>
      <div class="detail-block">
        <span class="field-label">Competitor moves</span>
        <div class="proof-shot-frame">${esc(b.competitorMove)}</div>
      </div>
      <div class="detail-block">
        <span class="field-label">What people asked for most</span>
        <div class="proof-shot-frame">${esc(b.topAsks)}</div>
      </div>
      <div class="detail-block">
        <span class="field-label">Money left on the table</span>
        <div class="proof-shot-frame">${esc(b.opportunity)}</div>
      </div>
    `;
  }

  function renderSettings() {
    document.querySelectorAll("[data-settings-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-settings-tab") === state.settingsTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".settings-panel").forEach((panel) => {
      const active = panel.id === "settings-" + state.settingsTab;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });

    $("bizNameInput").value = state.business.name;
    $("bizTradeInput").value = state.business.trade;
    $("bizLocationInput").value = state.business.location;
    $("bizWebsiteInput").value = state.business.website;
    $("bizToneInput").value = state.business.tone;

    const preview = $("settingsLogoPreview");
    if (state.business.logoDataUrl) {
      preview.innerHTML = `<img src="${esc(state.business.logoDataUrl)}" alt="Business logo" />`;
      $("removeLogoBtn").hidden = false;
    } else {
      preview.textContent = initialsOf(state.business.name);
      $("removeLogoBtn").hidden = true;
    }

    // Business memory list
    const memList = $("businessMemoryList");
    if (!state.business.memory.length) {
      memList.innerHTML = `<li class="field-hint">No saved answers yet — answer a Question of the Day on Today.</li>`;
    } else {
      memList.innerHTML = state.business.memory
        .map((m, idx) => `<li class="memory-item"><span>${esc(m)}</span><button type="button" class="quiet-link" data-del-mem="${idx}">Remove</button></li>`)
        .join("");
      memList.querySelectorAll("[data-del-mem]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.business.memory.splice(Number(btn.getAttribute("data-del-mem")), 1);
          saveState();
          renderSettings();
          showToast("Removed from business memory");
        });
      });
    }

    const gmailConn = state.inboxes.find((i) => i.provider === "gmail");
    const outlookConn = state.inboxes.find((i) => i.provider === "outlook");
    const emailRows = [
      { id: "gmail", icon: "gmail", name: "Gmail", conn: gmailConn, desc: gmailConn ? `${gmailConn.email} · 50/day` : "Not connected" },
      { id: "outlook", icon: "outlook", name: "Outlook", conn: outlookConn, desc: outlookConn ? `${outlookConn.email} · 50/day` : "Not connected" }
    ];
    $("emailAccountsList").innerHTML = emailRows
      .map((acc) => `
        <div class="account-row">
          <div class="account-row-left">
            <span class="plat-ico-wrap">${platformIcon(acc.icon, 19)}</span>
            <div class="account-row-info">
              <strong>${esc(acc.name)}</strong>
              <span>${esc(acc.desc)}</span>
            </div>
          </div>
          <button type="button" class="btn ${acc.conn ? "btn-secondary" : "btn-primary"} btn-sm" data-email-acc="${esc(acc.id)}">
            ${acc.conn ? "Disconnect" : "Connect"}
          </button>
        </div>`
      ).join("");

    $("emailAccountsList").querySelectorAll("[data-email-acc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prov = btn.getAttribute("data-email-acc");
        const exists = state.inboxes.some((i) => i.provider === prov);
        if (exists) {
          state.inboxes = state.inboxes.filter((i) => i.provider !== prov);
          saveState();
          renderSettings();
          showToast(`Disconnected ${prov === "gmail" ? "Gmail" : "Outlook"}`);
        } else {
          selectedProvider = prov;
          pendingSendLeadId = null;
          pendingComposePayload = null;
          openConnectSendModal();
        }
      });
    });

    const socialRows = [
      { id: "facebook", icon: "facebook", name: "Facebook", desc: state.socialConnected.facebook ? "Active" : "Not connected" },
      { id: "nextdoor", icon: "nextdoor", name: "Nextdoor", desc: state.socialConnected.nextdoor ? "Active" : "Not connected" },
      { id: "reddit", icon: "reddit", name: "Reddit", desc: state.socialConnected.reddit ? "Active" : "Not connected" },
      { id: "google", icon: "google", name: "Google Reviews", desc: state.socialConnected.google ? "Active" : "Not connected" }
    ];
    $("socialAccountsList").innerHTML = socialRows
      .map((acc) => {
        const isConn = !!state.socialConnected[acc.id];
        return `
        <div class="account-row">
          <div class="account-row-left">
            <span class="plat-ico-wrap">${platformIcon(acc.icon, 19)}</span>
            <div class="account-row-info">
              <strong>${esc(acc.name)}</strong>
              <span>${esc(acc.desc)}</span>
            </div>
          </div>
          <button type="button" class="btn ${isConn ? "btn-secondary" : "btn-ghost"} btn-sm" data-social-acc="${esc(acc.id)}">
            ${isConn ? "Connected" : "Connect"}
          </button>
        </div>`;
      }).join("");

    $("socialAccountsList").querySelectorAll("[data-social-acc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-social-acc");
        state.socialConnected[key] = !state.socialConnected[key];
        saveState();
        renderSettings();
        showToast(state.socialConnected[key] ? `Connected ${key}` : `Disconnected ${key}`);
      });
    });

    // Plans & Notifications
    const plan = PLANS[state.plan] || PLANS["24h"];
    document.querySelectorAll(".plan-row").forEach((row) => {
      const code = row.getAttribute("data-plan");
      const sel = code === state.plan;
      row.classList.toggle("selected", sel);
      row.querySelector("input").checked = sel;
    });
    $("billingCurrentLine").textContent = `7-day free trial · ${plan.name} ($${plan.price}/month) · ${plan.nextText}.`;
    $("toggleSmsHot").checked = state.notifications.smsHot;
    $("toggleSmsWrap").checked = state.notifications.smsWrap;
    $("toggleDailyDigest").checked = state.notifications.dailyDigest;
  }

  function renderAskDrawer() {
    $("askDrawerQuota").textContent =
      state.askRemaining > 0
        ? `${state.askRemaining} free ${state.askRemaining === 1 ? "question" : "questions"} left on your trial`
        : "Trial questions used · Upgrade anytime for unlimited answers";

    $("askThread").innerHTML = state.askHistory
      .map((m) => `<div class="ask-bubble ${m.role}">${esc(m.text)}</div>`)
      .join("");
    $("askThread").scrollTop = $("askThread").scrollHeight;

    const exhausted = state.askRemaining <= 0;
    $("askSuggestions").hidden = exhausted;
    $("askInput").disabled = exhausted;
    $("askSubmitBtn").disabled = exhausted;
    $("askInput").placeholder = exhausted ? "Upgrade your plan to ask more questions" : "Ask about your leads, competitors, or site…";
  }

  function renderAll() {
    applyThemeAndLang();
    renderHeaderAndNav();
    renderToday();
    renderMessages();
    renderSearches();
    renderSettings();
    renderAskDrawer();
  }

  /* ---------- Actions ---------- */

  function openConnectSendModal() {
    $("connectEmailInput").value = state.inboxEmail || "johnathan@austinshine.com";
    $("simpleAgreementCheck").checked = false;
    $("confirmConnectAndSendBtn").disabled = true;
    $("confirmConnectAndSendBtn").textContent =
      pendingSendLeadId || pendingComposePayload ? "Connect & send" : "Connect inbox";
    document.querySelectorAll(".provider-btn").forEach((btn) => {
      btn.classList.toggle("selected", btn.getAttribute("data-provider") === selectedProvider);
    });
    openModal("connectSendModal");
  }

  function finalizeSendLead(leadId, animateFocusCard) {
    const lead = state.leads.find((x) => x.id === leadId);
    if (!lead) return;

    const complete = () => {
      lead.status = "sent";
      lead.pipeline = lead.pipeline === "New" ? "Contacted" : lead.pipeline;
      lead.sentAt = "Sent just now";
      state.approvedThisSession += 1;
      state.proofExpanded = false;
      saveState();
      renderAll();
      showToast(`${lead.kind === "Smart Pitch" ? "Pitch" : "Reply"} sent to ${lead.name}`);
    };

    if (animateFocusCard) {
      const card = $("activeFocusCard");
      if (card) {
        card.classList.add("exiting");
        setTimeout(complete, 160);
        return;
      }
    }
    complete();
  }

  function handleSendLead(leadId, animateFocusCard) {
    if (!state.inboxes.length) {
      pendingSendLeadId = leadId;
      pendingComposePayload = null;
      openConnectSendModal();
      return;
    }
    finalizeSendLead(leadId, animateFocusCard);
  }

  function handleSkipLead(leadId, animateFocusCard) {
    const lead = state.leads.find((x) => x.id === leadId);
    if (!lead) return;

    const complete = () => {
      lead.status = "skipped";
      state.proofExpanded = false;
      saveState();
      renderAll();
      showToast(`Skipped ${lead.name}`);
    };

    if (animateFocusCard) {
      const card = $("activeFocusCard");
      if (card) {
        card.classList.add("exiting");
        setTimeout(complete, 150);
        return;
      }
    }
    complete();
  }

  function runManualCheck(addFreshLeadIfEmpty) {
    const btn = $("checkNowBtn");
    const dot = $("statusDot");
    btn.disabled = true;
    btn.classList.add("spinning");
    dot.classList.add("checking");

    setTimeout(() => {
      dot.classList.remove("checking");
      btn.classList.remove("spinning");
      btn.disabled = false;
      state.lastCheckedText = "Checked just now";

      const queueCount = state.leads.filter((l) => l.status === "queue").length;
      if (addFreshLeadIfEmpty || queueCount === 0) {
        state.leads.unshift({
          id: "l" + Date.now(),
          kind: "Lead Reply",
          name: "Jordan Hayes",
          initials: "JH",
          channel: "Nextdoor",
          sourceUrl: `nextdoor.com/${state.business.city.toLowerCase()}/p/new`,
          shareToken: "zb-proof-j99",
          caughtBecause: `Matched "${state.business.shortService}" + "${state.business.city}"`,
          time: "Just now",
          pipeline: "New",
          quote: `Anyone in ${state.business.city} available for ${state.business.shortService} later this week?`,
          draft: `Hi Jordan! We're local to ${state.business.city} and have openings later this week for ${state.business.shortService}. Happy to share quick pricing — what day works best for you?`,
          status: "queue"
        });
        state.focusIndex = 0;
        showToast("Found 1 new lead right now");
      } else {
        showToast("All active searches checked — up to date");
      }

      saveState();
      renderAll();
    }, 900);
  }

  function exportLeadsCsv() {
    const rows = [
      ["Name", "Type", "Channel", "Status", "Pipeline", "Time", "Quote", "Draft", "Source"]
    ];
    state.leads.forEach((l) => {
      rows.push([l.name, l.kind, l.channel, l.status, l.pipeline, l.time, l.quote, l.draft, l.sourceUrl || ""]);
    });
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "zenvobird-leads.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported zenvobird-leads.csv");
  }

  function answerQuestion(q) {
    if (state.askRemaining <= 0) return;
    state.askHistory.push({ role: "user", text: q });
    state.askRemaining -= 1;

    const queue = state.leads.filter((l) => l.status === "queue");
    const comp = state.searches.find((s) => s.type === "competitors" && s.priceAlert);
    const lower = q.toLowerCase();

    let reply = "";
    if (lower.includes("first") || lower.includes("lead") || lower.includes("who")) {
      reply = queue.length
        ? `Start with ${queue[0].name} on ${queue[0].channel} (${queue[0].time}). ${queue[0].caughtBecause} — your draft is waiting right on Today.`
        : `Your queue is empty right now — tap "Check now" anytime to pull fresh requests.`;
    } else if (lower.includes("competitor") || lower.includes("price")) {
      reply = comp
        ? `${comp.name} had the latest move: ${comp.summary}. Open Searches → Competitors for the before-and-after price proof.`
        : `No competitor price drops detected this week across your watched rivals.`;
    } else if (lower.includes("website") || lower.includes("site") || lower.includes("health")) {
      reply = `${state.business.website} is ${state.siteHealth.status} and your ${state.siteHealth.formStatus.toLowerCase()}. Top quick win: ${state.siteHealth.improvements[0]?.title || "keep pricing clear above the fold"}.`;
    } else {
      reply = `You have ${queue.length} items waiting for approval, ${state.autoPosts.filter((p) => p.status === "pending").length} Auto Posts queued, and ${state.searches.filter((s) => s.active).length} active searches on your ${PLANS[state.plan].name} plan.`;
    }

    state.askHistory.push({ role: "assistant", text: reply });
    saveState();
    renderHeaderAndNav();
    renderAskDrawer();
  }

  function runOnboarding(trade, location, website) {
    const formWrap = $("onboardingFormWrap");
    const progWrap = $("onboardingProgressWrap");
    formWrap.hidden = true;
    progWrap.hidden = false;
    $("obProgressSubtitle").textContent = `Checking communities, competitors, and ${website || "your site"} near ${location}.`;

    const bar = $("obProgressBar");
    const steps = Array.from($("obProgressSteps").querySelectorAll("li"));
    steps.forEach((s) => { s.className = ""; });
    bar.style.width = "12%";

    [
      { ms: 200, idx: 0, pct: 28 },
      { ms: 750, idx: 1, pct: 56 },
      { ms: 1350, idx: 2, pct: 84 },
      { ms: 1900, idx: 3, pct: 100 }
    ].forEach(({ ms, idx, pct }) => {
      setTimeout(() => {
        steps.forEach((s, i) => { s.className = i < idx ? "done" : i === idx ? "active" : ""; });
        bar.style.width = pct + "%";
      }, ms);
    });

    setTimeout(() => {
      steps.forEach((s) => { s.className = "done"; });
      const lower = trade.toLowerCase();
      let matchedPreset = null;
      if (lower.includes("hvac") || lower.includes("furnace") || lower.includes("ac")) matchedPreset = "hvac";
      else if (lower.includes("roof")) matchedPreset = "roofing";
      else if (lower.includes("detail") || lower.includes("car wash")) matchedPreset = "detailing";

      const city = location.split(",")[0].trim() || location;
      const cleanSite = (website || "").replace(/^https?:\/\//, "").trim() || `${city.toLowerCase().replace(/\s+/g, "")}pros.com`;
      const shortService = trade.split(/\s+/).slice(-2).join(" ").toLowerCase();

      if (matchedPreset && location.toLowerCase().includes(PRESETS[matchedPreset].city.toLowerCase())) {
        const fresh = makeInitialState(matchedPreset);
        fresh.theme = state.theme;
        fresh.lang = state.lang;
        fresh.plan = state.plan;
        fresh.lastCheckedText = "Checked just now";
        state = fresh;
      } else {
        const bizTitle = `${city} ${trade.split(" ")[0].replace(/^./, (c) => c.toUpperCase())} Co.`;
        state.business.name = bizTitle;
        state.business.trade = trade;
        state.business.shortService = shortService;
        state.business.location = location;
        state.business.city = city;
        state.business.website = cleanSite;
        state.leads = [
          {
            id: "c1", kind: "Lead Reply", name: "Taylor Bennett", initials: "TB", channel: "Facebook",
            sourceUrl: `facebook.com/groups/${city.toLowerCase().replace(/\s+/g, "")}/p/101`, shareToken: "zb-proof-c101",
            caughtBecause: `Matched "${shortService}" + "${city}"`, time: "12m ago", pipeline: "New",
            quote: `Anyone recommend a reliable pro for ${shortService} in ${city} this week?`,
            draft: `Hi Taylor! We're right here in ${city} and handle ${trade.toLowerCase()} with transparent pricing. What day works best for a quick quote?`,
            status: "queue"
          },
          {
            id: "c2", kind: "Smart Pitch", name: "Samira Patel · Local Partner", initials: "SP", channel: "Email",
            sourceUrl: `${city.toLowerCase().replace(/\s+/g, "")}-directory.example`, shareToken: "zb-proof-c102",
            caughtBecause: `Verified local prospect in ${city}`, time: "34m ago", pipeline: "New",
            quote: `Growing local business near ${city} matching your ${shortService} ideal customer profile.`,
            draft: `Hi Samira — we're a local ${trade.toLowerCase()} team right here in ${city} (${cleanSite}). Would love to send over straightforward pricing if you ever need a dependable crew!`,
            status: "queue"
          }
        ];
        state.focusIndex = 0;
        state.lastCheckedText = "Checked just now";
      }

      state.view = "today";
      saveState();
      closeModal("onboardingModal");
      formWrap.hidden = false;
      progWrap.hidden = true;
      renderAll();
      showToast(`Found ${state.leads.filter((l) => l.status === "queue").length} verified leads in ${state.business.city}`);
    }, 2300);
  }

  /* ---------- Event Wiring ---------- */

  function bindEvents() {
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        saveState();
        closeAllPopovers();
        renderAll();
      });
    });

    $("brandHomeLink").addEventListener("click", (e) => {
      e.preventDefault();
      state.view = "today";
      saveState();
      renderAll();
    });

    $("checkNowBtn").addEventListener("click", () => runManualCheck(false));

    // Alerts Popover
    $("alertsBellBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const pop = $("alertsPopover");
      const open = pop.hidden;
      closeAllPopovers();
      if (open) {
        pop.hidden = false;
        $("alertsBellBtn").setAttribute("aria-expanded", "true");
      }
    });
    $("markAlertsReadBtn").addEventListener("click", () => {
      state.alerts.forEach((a) => { a.unread = false; });
      saveState();
      renderHeaderAndNav();
    });

    // Profile Popover
    $("profileMenuBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const pop = $("profilePopover");
      const open = pop.hidden;
      closeAllPopovers();
      if (open) {
        pop.hidden = false;
        $("profileMenuBtn").setAttribute("aria-expanded", "true");
      }
    });

    $("menuAskBtn").addEventListener("click", () => {
      closeAllPopovers();
      $("askDrawerBackdrop").hidden = false;
      renderAskDrawer();
    });
    $("closeAskDrawerBtn").addEventListener("click", () => { $("askDrawerBackdrop").hidden = true; });
    $("askDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("askDrawerBackdrop")) $("askDrawerBackdrop").hidden = true;
    });

    const openBrief = () => {
      closeAllPopovers();
      renderBriefDrawer();
      $("briefDrawerBackdrop").hidden = false;
    };
    $("menuBriefBtn").addEventListener("click", openBrief);
    $("mondayBriefWhisperBtn").addEventListener("click", openBrief);
    $("closeBriefDrawerBtn").addEventListener("click", () => { $("briefDrawerBackdrop").hidden = true; });
    $("briefDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("briefDrawerBackdrop")) $("briefDrawerBackdrop").hidden = true;
    });

    $("menuDarkToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyThemeAndLang();
    });
    $("settingsDarkToggle").addEventListener("change", (e) => {
      state.theme = e.target.checked ? "dark" : "light";
      saveState();
      applyThemeAndLang();
    });

    const onLangChange = (val) => {
      state.lang = val;
      saveState();
      applyThemeAndLang();
      showToast("Language updated");
    };
    $("menuLangSelect").addEventListener("change", (e) => onLangChange(e.target.value));
    $("settingsLangSelect").addEventListener("change", (e) => onLangChange(e.target.value));

    $("menuRunSetup").addEventListener("click", () => {
      $("obTrade").value = state.business.trade;
      $("obLocation").value = state.business.location;
      $("obWebsite").value = state.business.website;
      $("onboardingFormWrap").hidden = false;
      $("onboardingProgressWrap").hidden = true;
      openModal("onboardingModal");
    });

    $("menuWhatChanged").addEventListener("click", () => openModal("auditModal"));
    $("menuSignOut").addEventListener("click", () => {
      closeAllPopovers();
      showToast("Signed out (preview mode)");
    });

    // Today whispers
    $("competitorWhisperBtn").addEventListener("click", () => {
      state.view = "searches";
      state.searchTab = "competitors";
      saveState();
      renderAll();
      const comp = state.searches.find((s) => s.type === "competitors" && s.priceAlert) ||
                   state.searches.find((s) => s.type === "competitors");
      if (comp) openSearchDrawer(comp.id);
    });

    $("qdayToggleBtn").addEventListener("click", () => {
      const form = $("qdayInlineForm");
      form.hidden = !form.hidden;
      $("qdayToggleBtn").setAttribute("aria-expanded", String(!form.hidden));
      if (!form.hidden) $("qdayAnswerInput").focus();
    });
    $("qdaySkipBtn").addEventListener("click", () => {
      state.qday.dismissed = true;
      saveState();
      renderToday();
    });
    $("qdayInlineForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ans = $("qdayAnswerInput").value.trim();
      if (!ans) return;
      state.business.memory.unshift(ans);
      state.qday.answered = true;
      $("qdayAnswerInput").value = "";
      $("qdayInlineForm").hidden = true;
      saveState();
      renderAll();
      showToast("Saved to your business memory");
    });

    // Auto-send
    const enableAuto = () => {
      state.autoSend = true;
      saveState();
      renderAll();
      showToast("Auto-send enabled for strong matches");
    };
    const dismissOffer = () => {
      state.autoSendDismissed = true;
      saveState();
      renderAll();
    };
    $("todayEnableAutoSendBtn").addEventListener("click", enableAuto);
    $("msgEnableAutoSendBtn").addEventListener("click", enableAuto);
    $("todayDismissAutoSendBtn").addEventListener("click", dismissOffer);
    $("msgDismissAutoSendBtn").addEventListener("click", dismissOffer);
    $("autoSendToggle").addEventListener("change", (e) => {
      state.autoSend = e.target.checked;
      saveState();
      renderAll();
      showToast(state.autoSend ? "Auto-send turned on" : "Auto-send paused — manual approval active");
    });

    // Messages tabs, CSV export, Compose
    document.querySelectorAll("[data-msg-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.msgTab = btn.getAttribute("data-msg-tab");
        saveState();
        renderMessages();
      });
    });
    $("exportCsvBtn").addEventListener("click", exportLeadsCsv);

    $("openComposeBtn").addEventListener("click", () => {
      $("composeInboxCallout").hidden = state.inboxes.length > 0;
      openModal("composeModal");
    });
    $("composeConnectBtn").addEventListener("click", () => {
      closeModal("composeModal");
      pendingSendLeadId = null;
      pendingComposePayload = null;
      openConnectSendModal();
    });
    $("composeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        to: $("composeTo").value.trim(),
        subject: $("composeSubject").value.trim(),
        body: $("composeBody").value.trim()
      };
      if (!state.inboxes.length) {
        pendingComposePayload = payload;
        pendingSendLeadId = null;
        closeModal("composeModal");
        openConnectSendModal();
        return;
      }
      sendComposedEmail(payload);
      closeModal("composeModal");
    });

    // Connect inbox modal
    document.querySelectorAll(".provider-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedProvider = btn.getAttribute("data-provider");
        document.querySelectorAll(".provider-btn").forEach((b) => {
          b.classList.toggle("selected", b === btn);
        });
      });
    });
    $("simpleAgreementCheck").addEventListener("change", (e) => {
      $("confirmConnectAndSendBtn").disabled = !e.target.checked;
    });
    $("confirmConnectAndSendBtn").addEventListener("click", () => {
      const email = $("connectEmailInput").value.trim() || state.inboxEmail;
      state.inboxEmail = email;
      if (!state.inboxes.some((i) => i.provider === selectedProvider)) {
        state.inboxes.push({ provider: selectedProvider, email });
      }
      closeModal("connectSendModal");
      saveState();

      if (pendingSendLeadId) {
        const id = pendingSendLeadId;
        pendingSendLeadId = null;
        finalizeSendLead(id, state.view === "today");
      } else if (pendingComposePayload) {
        const p = pendingComposePayload;
        pendingComposePayload = null;
        sendComposedEmail(p);
      } else {
        renderAll();
        showToast(`${selectedProvider === "gmail" ? "Gmail" : "Outlook"} connected`);
      }
    });

    // Connect Private Site modal (Honest receipt flow)
    $("confirmConnectSiteBtn").addEventListener("click", () => {
      const s = state.searches.find((x) => x.id === pendingSiteSearchId);
      if (s) {
        s.receipt = "OK";
        s.summary = "Connected · 1 new lead caught · Checked just now";
        s.history.unshift("Session saved — private group checked cleanly");
        state.alerts = state.alerts.filter((a) => a.id !== "a3");
        saveState();
        renderAll();
        showToast(`Connected ${s.name}`);
      }
      pendingSiteSearchId = null;
      closeModal("connectSiteModal");
    });

    // Searches tabs, Add Search + Starter Pages
    document.querySelectorAll("[data-search-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.searchTab = btn.getAttribute("data-search-tab");
        saveState();
        renderSearches();
      });
    });
    $("searchFilterInput").addEventListener("input", () => renderSearches());

    const setAddModalMode = (mode) => {
      $("tabAddManual").classList.toggle("active", mode === "manual");
      $("tabAddStarter").classList.toggle("active", mode === "starter");
      $("addSearchForm").hidden = mode !== "manual";
      $("starterFinderWrap").hidden = mode !== "starter";
      if (mode === "starter") renderStarterPagesList();
    };
    $("tabAddManual").addEventListener("click", () => setAddModalMode("manual"));
    $("tabAddStarter").addEventListener("click", () => setAddModalMode("starter"));

    $("searchesAddBtn").addEventListener("click", () => {
      $("addSearchForm").reset();
      setAddModalMode("manual");
      openModal("addSearchModal");
    });
    $("openStarterPagesBtn").addEventListener("click", () => {
      setAddModalMode("starter");
      openModal("addSearchModal");
    });

    $("addSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const type = $("newSearchType").value;
      const name = $("newSearchName").value.trim();
      const url = $("newSearchUrl").value.trim().replace(/^https?:\/\//, "");
      const rule = $("newSearchRule").value.trim();
      state.searches.unshift({
        id: "s" + Date.now(),
        type,
        name,
        url,
        rule,
        summary: type === "competitors" ? "Baseline captured · Checked just now" : "Active · Checked just now",
        receipt: "OK",
        active: true,
        history: ["Added today — baseline check complete"]
      });
      state.lastCheckedText = "Checked just now";
      saveState();
      closeModal("addSearchModal");
      renderAll();
      showToast(`Added "${name}" and checked now`);
    });

    $("closeSearchDrawerBtn").addEventListener("click", () => { $("searchDrawerBackdrop").hidden = true; });
    $("searchDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target === $("searchDrawerBackdrop")) $("searchDrawerBackdrop").hidden = true;
    });

    // Settings
    document.querySelectorAll("[data-settings-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settingsTab = btn.getAttribute("data-settings-tab");
        saveState();
        renderSettings();
      });
    });

    $("businessForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.business.name = $("bizNameInput").value.trim();
      state.business.trade = $("bizTradeInput").value.trim();
      state.business.location = $("bizLocationInput").value.trim();
      state.business.city = state.business.location.split(",")[0].trim() || state.business.location;
      state.business.website = $("bizWebsiteInput").value.trim();
      state.business.tone = $("bizToneInput").value.trim();
      saveState();
      renderAll();
      showToast("Business info saved");
    });

    $("logoFileInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.business.logoDataUrl = String(reader.result);
        saveState();
        renderAll();
        showToast("Logo updated");
      };
      reader.readAsDataURL(file);
    });
    $("removeLogoBtn").addEventListener("click", () => {
      state.business.logoDataUrl = null;
      $("logoFileInput").value = "";
      saveState();
      renderAll();
      showToast("Logo removed");
    });

    // Plan radio change (fixes duplicate toast bug by listening on input change, not label click!)
    document.querySelectorAll('input[name="planSpeed"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        const plan = e.target.value;
        if (plan && PLANS[plan] && plan !== state.plan) {
          state.plan = plan;
          saveState();
          renderAll();
          showToast(`Switched to ${PLANS[plan].name} ($${PLANS[plan].price}/mo · every ${PLANS[plan].hours}h)`);
        }
      });
    });

    $("toggleSmsHot").addEventListener("change", (e) => {
      state.notifications.smsHot = e.target.checked;
      saveState();
      showToast(e.target.checked ? "Hot-lead SMS texts on" : "Hot-lead SMS texts off");
    });
    $("toggleSmsWrap").addEventListener("change", (e) => {
      state.notifications.smsWrap = e.target.checked;
      saveState();
      showToast(e.target.checked ? "Scan wrap-up texts on" : "Scan wrap-up texts off");
    });
    $("toggleDailyDigest").addEventListener("change", (e) => {
      state.notifications.dailyDigest = e.target.checked;
      saveState();
      showToast(e.target.checked ? "Daily digest & Monday brief on" : "Daily digest off");
    });

    $("supportForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("supportMessageInput").value = "";
      showToast("Sent to Zenvobird Support — a real person will reply shortly");
    });

    $("resetDemoBtn").addEventListener("click", () => {
      state = makeInitialState("detailing");
      saveState();
      renderAll();
      showToast("Preview workspace reset");
    });
    $("deleteAccountBtn").addEventListener("click", () => {
      showToast("Preview mode — account deletion disabled");
    });

    // Onboarding
    document.querySelectorAll(".preset-chip[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.getAttribute("data-preset")];
        if (!p) return;
        $("obTrade").value = p.trade;
        $("obLocation").value = p.location;
        $("obWebsite").value = p.website;
      });
    });
    $("onboardingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      runOnboarding(
        $("obTrade").value.trim(),
        $("obLocation").value.trim(),
        $("obWebsite").value.trim()
      );
    });

    // Ask Zenvobird
    $("askSuggestions").querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => answerQuestion(btn.getAttribute("data-q")));
    });
    $("askForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("askInput").value.trim();
      if (!q) return;
      $("askInput").value = "";
      answerQuestion(q);
    });

    // Global modal & popover dismiss
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".popover-anchor")) closeAllPopovers();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllPopovers();
        document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((el) => {
          el.hidden = true;
        });
      }
    });
  }

  function sendComposedEmail(payload) {
    state.leads.unshift({
      id: "m" + Date.now(),
      kind: "Smart Pitch",
      name: payload.to.split("@")[0] || payload.to,
      initials: initialsOf(payload.to),
      channel: "Email",
      time: "Just now",
      pipeline: "Contacted",
      quote: payload.subject,
      draft: payload.body,
      status: "sent",
      sentAt: "Sent just now"
    });
    state.msgTab = "sent";
    $("composeForm").reset();
    saveState();
    renderAll();
    showToast(`Message sent to ${payload.to}`);
  }

  bindEvents();
  renderAll();
})();
