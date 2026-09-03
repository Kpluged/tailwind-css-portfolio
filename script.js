const body = document.body;
const loader = document.querySelector(".loader");
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const observedItems = document.querySelectorAll(".observe");
const projectStack = document.querySelector("[data-project-stack]");
const amsStack = document.querySelector("[data-ams-stack]");
const supportStack = document.querySelector("[data-support-stack]");
const digitrakStack = document.querySelector("[data-digitrak-stack]");
const cardStack = document.querySelector("[data-card-stack]");
const hocCardStack = document.querySelector("[data-hoc-card-stack]");

const ceonProjectModules = [
  {
    kicker: "01 / Storefront",
    title: "A calm landing page for serious energy decisions",
    meta: "Homepage / Product positioning",
    body:
      "The Ceon Energy homepage frames solar, inverter, battery, and street lighting solutions around trust: clear claims, visible product ranges, quote actions, and service reassurance.",
    bullets: [
      "Hero section with immediate product-service clarity",
      "Quote and catalogue entry points",
      "Proof points for system design, quality components, and maintenance",
    ],
  },
  {
    kicker: "02 / Catalogue",
    title: "A product system that can be filtered without friction",
    meta: "Products / Discovery",
    body:
      "The catalogue organizes batteries, inverters, solar panels, and street lights into scannable cards with category tags, featured states, stock messaging, prices, and cart actions.",
    bullets: [
      "Sidebar filters for categories and price range",
      "Product cards designed for fast comparison",
      "Clear commerce states for stock, price, and add-to-cart",
    ],
  },
  {
    kicker: "03 / Planning",
    title: "A project planner that turns needs into quote-ready intent",
    meta: "Planner / Conversion",
    body:
      "The project planner concept helps customers move from vague energy needs to a structured brief, giving Ceon Energy enough context to recommend the right setup.",
    bullets: [
      "Use-case driven planning for homes, SMEs, and businesses",
      "Guided flow for backup power and storage requirements",
      "Designed to support sales follow-up without overwhelming users",
    ],
  },
  {
    kicker: "04 / System",
    title: "A visual language built for utility, clarity, and scale",
    meta: "Design system / Frontend",
    body:
      "The interface uses a restrained green system, spacious cards, soft borders, and consistent product metadata so the experience feels dependable across landing, catalogue, and quote flows.",
    bullets: [
      "Reusable navigation, buttons, product cards, and filter controls",
      "Responsive layouts for desktop and mobile shopping",
      "A structure ready for future product and service expansion",
    ],
  },
];

const amsProjectModules = [
  {
    kicker: "01 / Portfolio Overview",
    title: "Portfolio intelligence for 752 live assets",
    meta: "Dashboard / Analytics",
    body:
      "A.M.S now opens around a portfolio overview that turns the register into an operational readout: 752 assets, 28 sites, availability, assignment utilization, book-value readiness, data health, category distribution, and status mix.",
    bullets: [
      "Import, export, and add-asset actions are available from the dashboard",
      "Data-health gaps expose missing costs and photos before reporting breaks",
      "Category and status breakdowns help leaders see portfolio shape quickly",
    ],
  },
  {
    kicker: "02 / Location Governance",
    title: "Asset locations that act like operational filters",
    meta: "Locations / Data quality",
    body:
      "The locations view groups the portfolio by physical site and floor so teams can inspect Ground Floor Lounge, Compound, Poolside, Gatehouse, and other spaces with category counts and portfolio-value context.",
    bullets: [
      "View assets opens a filtered register for that location",
      "Rename and merge reduce duplicate site names and messy records",
      "Delete-all controls support careful cleanup for full locations",
    ],
  },
  {
    kicker: "03 / Command K",
    title: "Critical actions in a second",
    meta: "Command palette / Workflow speed",
    body:
      "The Cmd/Ctrl+K palette gives admins a fast operating layer for searching assets, jumping to pages, adding an asset, scanning an asset tag, or signing out without digging through navigation.",
    bullets: [
      "Asset search uses the same live register data",
      "Quick actions cover add asset, scan asset tag, and sign out",
      "Navigation is grouped into Operations, Intelligence, and Administration",
    ],
  },
  {
    kicker: "04 / Full-stack System",
    title: "A React and Supabase foundation for real operations",
    meta: "Engineering / Product systems",
    body:
      "The product is built as a functional internal system, not a static mockup, with authenticated roles, protected routes, Supabase-backed asset records, audit activity, reports, notifications, QR workflows, and responsive enterprise UI.",
    bullets: [
      "Admin, manager, and staff roles shape visible actions",
      "Asset lifecycle workflows cover assignment, maintenance, reporting, and approvals",
      "Designed to keep data quality and daily operations connected",
    ],
  },
];

const supportProjectModules = [
  {
    kicker: "01 / Analytics",
    title: "A service desk view that turns support volume into signal",
    meta: "Dashboard / IT admin",
    body:
      "The analytics dashboard gives IT admins an immediate read on ticket volume, resolved requests, first response time, SLA compliance, and ARIA deflection.",
    bullets: [
      "Time-range filters for Today, 7 Days, 30 Days, and 90 Days",
      "Performance cards for ticket health and response behavior",
      "Charts for category distribution and ticket activity over time",
    ],
  },
  {
    kicker: "02 / Member Portal",
    title: "A secure entry point for internal operations",
    meta: "Authentication / Access",
    body:
      "The login experience frames the support desk as a private internal operations portal, with a premium HOCCAPITAL look and clear member-only access cues.",
    bullets: [
      "Credential-based access flow",
      "Company SSO unavailable state",
      "Designed to feel secure without adding friction",
    ],
  },
  {
    kicker: "03 / Request Flow",
    title: "A structure for moving from issue to resolution",
    meta: "Tickets / Workflow design",
    body:
      "The system supports the everyday service workflow: new requests, user tickets, all-ticket management, agent assignment, knowledge base guidance, and admin oversight.",
    bullets: [
      "Clear navigation for users and IT admins",
      "Knowledge base and ARIA chat support entry points",
      "Admin tools for agent and user management",
    ],
  },
  {
    kicker: "04 / Operations System",
    title: "Designed for calmer support teams and better reporting",
    meta: "System design / Reporting",
    body:
      "The product reduces operational noise by giving teams a single place to understand service demand, report on performance, and keep internal requests moving.",
    bullets: [
      "SLA and response-time visibility",
      "Reporting-ready service desk metrics",
      "Premium dark interface aligned with HOCCAPITAL systems",
    ],
  },
];

const digitrakProjectModules = [
  {
    kicker: "01 / Access",
    title: "A private entry point for high-trust users",
    meta: "Authentication / Member access",
    body:
      "DigiTrack opens with an invitation-only posture and secure operator login, reinforcing that the product is built for confidential mobility intelligence rather than public browsing.",
    bullets: [
      "Member login and operator passphrase flows",
      "Trusted device and request-access cues",
      "Premium visual system for confidentiality and control",
    ],
  },
  {
    kicker: "02 / Intelligence Model",
    title: "Jurisdiction as a measurable operating signal",
    meta: "Product strategy / Data model",
    body:
      "The platform frames jurisdictions, members, accounts, applications, and mobility events as linked signals that administrators can search, compare, and export.",
    bullets: [
      "Doctrine and pillar pages define the product premise",
      "Global member and account intelligence views",
      "Exportable intelligence for operational reporting",
    ],
  },
  {
    kicker: "03 / Admin Console",
    title: "One dashboard for members, accounts, and applications",
    meta: "Dashboard / Operations",
    body:
      "The admin console gives operators a real-time overview of active members, pending applications, total accounts, deployed capital, and recent activity across the network.",
    bullets: [
      "Search across sovereign IDs and jurisdiction records",
      "Quick actions for member invites, accounts, and events",
      "Live network and ledger-sync indicators",
    ],
  },
  {
    kicker: "04 / Travel Matrix",
    title: "Movement patterns translated into actionable intelligence",
    meta: "Mobility / Signal mapping",
    body:
      "The Travel Matrix turns member movement into a map-based intelligence surface, helping administrators see active routes, regional anomalies, and members in transit.",
    bullets: [
      "Live flow map for jurisdiction movement density",
      "Anomaly callouts with region-level signal changes",
      "Active member transit list for fast drill-in",
    ],
  },
];

const businessCardModules = [
  {
    kicker: "01 / Positioning",
    title: "A first impression built around premium trust",
    meta: "Brand tone / Client handoff",
    body:
      "The card was designed to make the dealership feel curated and established, using a restrained luxury palette and strong hierarchy instead of loud promotional styling.",
    bullets: [
      "Black and gold treatment for premium automotive cues",
      "Minimal structure that keeps the dealership identity central",
      "Designed for in-person handoff and digital portfolio preview",
    ],
  },
  {
    kicker: "02 / Layout",
    title: "Front and back treated as one brand system",
    meta: "Print design / Information hierarchy",
    body:
      "The front carries the visual identity while the back organizes contact details with enough spacing to feel intentional, not crowded.",
    bullets: [
      "Distinct front and reverse compositions",
      "Clear contact hierarchy for quick scanning",
      "Balanced decorative detail with practical readability",
    ],
  },
  {
    kicker: "03 / Delivery",
    title: "Vector artwork prepared for sharp output",
    meta: "SVG / Production asset",
    body:
      "Using SVG keeps the design crisp at multiple preview sizes and supports a cleaner handoff for print preparation or future brand adaptations.",
    bullets: [
      "Crisp vector output for display and print workflows",
      "Reusable front and back artwork files",
      "Portfolio page displays the actual SVG card assets",
    ],
  },
];

const hocCardModules = [
  {
    kicker: "01 / Brand Signal",
    title: "A small-format artifact with executive presence",
    meta: "Brand identity / Print design",
    body:
      "The HOC Capital Club card was designed to feel private and premium, using restrained composition, dark contrast, and gold detailing to match the club's executive tone.",
    bullets: [
      "Black-and-gold visual language aligned with HOC Capital Club",
      "Minimal structure for a confident first impression",
      "Designed for high-trust, in-person introductions",
    ],
  },
  {
    kicker: "02 / Front and Back",
    title: "Two sides working as one identity system",
    meta: "Layout / Hierarchy",
    body:
      "The front establishes the brand presence while the back supports recognition and follow-up, keeping the card useful without losing the luxury feel.",
    bullets: [
      "Front side focused on brand impact",
      "Reverse side designed for practical contact use",
      "Balanced spacing for readability at business-card scale",
    ],
  },
  {
    kicker: "03 / Production",
    title: "Crisp vector artwork ready for handoff",
    meta: "SVG / Print-ready asset",
    body:
      "The SVG source preserves sharp detail and gives the design flexibility for preview, print preparation, and future brand-system extensions.",
    bullets: [
      "Vector artwork for clean scaling",
      "Separate front and back deliverables",
      "Portfolio preview uses the actual card SVGs",
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  initAmbientBackground();

  const canUsePointerEffects = window.matchMedia(
    "(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  ).matches;

  if (canUsePointerEffects) {
    const cursorGlow = document.createElement("div");
    let pointerFrame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    cursorGlow.className = "cursor-glow";
    document.body.appendChild(cursorGlow);

    document.addEventListener(
      "mousemove",
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;

        if (pointerFrame) {
          return;
        }

        pointerFrame = window.requestAnimationFrame(() => {
          const xPercent = `${50 + (pointerX / window.innerWidth - 0.5) * 12}%`;
          const yPercent = `${50 + (pointerY / window.innerHeight - 0.5) * 8}%`;

          cursorGlow.style.left = `${pointerX}px`;
          cursorGlow.style.top = `${pointerY}px`;
          cursorGlow.classList.add("is-active");

          document.body.style.setProperty("--bg-x", xPercent);
          document.body.style.setProperty("--bg-y", yPercent);
          pointerFrame = 0;
        });
      },
      { passive: true }
    );
  }

  if (projectStack) {
    renderProjectPanels(projectStack, ceonProjectModules);
  }

  if (amsStack) {
    renderProjectPanels(amsStack, amsProjectModules);
  }

  if (supportStack) {
    renderProjectPanels(supportStack, supportProjectModules);
  }

  if (digitrakStack) {
    renderProjectPanels(digitrakStack, digitrakProjectModules);
  }

  if (cardStack) {
    renderProjectPanels(cardStack, businessCardModules);
  }

  if (hocCardStack) {
    renderProjectPanels(hocCardStack, hocCardModules);
  }

  initSectionEntryReveal();
});

function initAmbientBackground() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let scrollFrame = 0;

  const updateBackgroundScroll = () => {
    const maxOffset = window.matchMedia("(max-width: 760px)").matches ? 48 : 92;
    const offset = Math.min(window.scrollY * 0.045, maxOffset);

    document.body.style.setProperty("--bg-scroll", `${offset.toFixed(1)}px`);
    scrollFrame = 0;
  };

  const requestBackgroundScroll = () => {
    if (scrollFrame) {
      return;
    }

    scrollFrame = window.requestAnimationFrame(updateBackgroundScroll);
  };

  updateBackgroundScroll();
  window.addEventListener("scroll", requestBackgroundScroll, { passive: true });
  window.addEventListener("resize", requestBackgroundScroll);
}

function renderProjectPanels(stack, modules) {
  stack.innerHTML = modules
    .map(
      (project, index) => `
        <article class="project-panel${index === 0 ? " is-open" : ""}">
          <button
            class="project-panel__button"
            type="button"
            aria-expanded="${index === 0 ? "true" : "false"}"
          >
            <span>
              <span class="project-panel__kicker">${project.kicker}</span>
              <span class="project-panel__title">${project.title}</span>
            </span>
            <span class="project-panel__icon" aria-hidden="true">+</span>
          </button>
          <div class="project-panel__content">
            <div class="project-panel__meta">
              <span>Scope</span>
              ${project.meta}
            </div>
            <div>
              <p>${project.body}</p>
              <ul class="project-panel__bullets">
                ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
              </ul>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  stack.querySelectorAll(".project-panel__button").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".project-panel");
      const isOpen = panel.classList.contains("is-open");

      stack.querySelectorAll(".project-panel").forEach((item) => {
        item.classList.remove("is-open");
        item
          .querySelector(".project-panel__button")
          .setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        panel.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
}

const sectionEntrySelector = [
  ".hero",
  ".info",
  ".footer",
  ".project-hero",
  ".project-gallery figure",
  ".project-explorer",
  ".project-panel",
  ".ams-writeup",
  ".ams-metrics article",
  ".business-card-spread",
].join(", ");

function initSectionEntryReveal() {
  const sectionEntries = document.querySelectorAll(sectionEntrySelector);

  if (!("IntersectionObserver" in window)) {
    sectionEntries.forEach((entry) => entry.classList.add("is-visible"));
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px 4% 0px",
    }
  );

  sectionEntries.forEach((entry, index) => {
    entry.classList.add("section-entry");
    entry.style.setProperty("--entry-delay", `${Math.min(index * 40, 240)}ms`);
    sectionObserver.observe(entry);
  });
}

const revealPage = () => {
  const loaderDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 350;

  window.setTimeout(() => {
    loader?.classList.add("is-hidden");
    body.classList.remove("is-loading");
    body.classList.add("is-ready");
    window.setTimeout(() => body.classList.add("is-reveal-settled"), 900);

    const heroTitle = document.querySelector(".hero h1");

    if (heroTitle && !heroTitle.dataset.letterReveal) {
      const words = heroTitle.textContent.trim().split(/\s+/);
      let characterIndex = 0;

      heroTitle.textContent = "";
      heroTitle.dataset.letterReveal = "true";

      words.forEach((word, wordIndex) => {
        const wordSpan = document.createElement("span");

        wordSpan.style.display = "inline-block";
        wordSpan.style.whiteSpace = "nowrap";

        [...word].forEach((character) => {
          const letterSpan = document.createElement("span");

          letterSpan.textContent = character;
          letterSpan.style.display = "inline-block";
          letterSpan.style.opacity = "0";
          letterSpan.style.transform = "translateY(0.4em)";
          letterSpan.style.transition = "opacity 420ms ease, transform 420ms ease";
          letterSpan.style.transitionDelay = `${120 + characterIndex * 28}ms`;
          wordSpan.appendChild(letterSpan);
          characterIndex += 1;

          requestAnimationFrame(() => {
            letterSpan.style.opacity = "1";
            letterSpan.style.transform = "translateY(0)";
          });
        });

        heroTitle.appendChild(wordSpan);

        if (wordIndex < words.length - 1) {
          heroTitle.appendChild(document.createTextNode(" "));
        }
      });
    }
  }, loaderDelay);
};

if (document.readyState === "complete") {
  revealPage();
} else {
  window.addEventListener("load", revealPage, { once: true });
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  menuToggle.classList.toggle("is-open", !isOpen);
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.classList.remove("is-open");
    siteNav.classList.remove("is-open");
  }
});

const handleNavbarScroll = () => {
  const isScrolled = window.scrollY > 60;

  document.querySelector("nav")?.classList.toggle("scrolled", isScrolled);
  siteHeader?.classList.toggle("scrolled", isScrolled);
};

window.addEventListener("scroll", handleNavbarScroll);
handleNavbarScroll();

const itemObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        itemObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.06,
    rootMargin: "0px 0px 16% 0px",
  }
);

observedItems.forEach((item) => itemObserver.observe(item));
