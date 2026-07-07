const siteConfig = {
  company: "Rapid Restore Connect",
  domain: "rapidrestoreconnect.com",
  website: "https://rapidrestoreconnect.com",
  email: "support@rapidrestoreconnect.com",
  phone: "(888) 410-0714",
  phoneHref: "+18884100714",
  phoneLabel: "24/7 connection line",
  address: "1820 Ridgeview Drive, Suite 240, Denver, CO 80202",
  companyId: "RRC-AGG-2047",
  footerText:
    "Fast water damage help for leaks, flooding, drying, cleanup, and repair questions in participating local markets.",
  footerCompanyLine:
    "Rapid Restore Connect - 1820 Ridgeview Drive, Suite 240, Denver, CO 80202 - ID RRC-AGG-2047",
  copyright: "Copyright (c) 2026 Rapid Restore Connect. All rights reserved.",
};

const servicePages = [
  { href: "water-extraction.html", label: "Water Extraction" },
  { href: "structural-drying.html", label: "Structural Drying" },
  { href: "mold-prevention.html", label: "Mold Prevention" },
  { href: "burst-pipe.html", label: "Burst Pipe Cleanup" },
  { href: "storm-flood.html", label: "Storm & Flood Damage" },
  { href: "sewage-cleanup.html", label: "Sewage Backup Cleanup" },
  { href: "repair-reconstruction.html", label: "Repair & Reconstruction" },
];

function pathPrefix() {
  return window.location.pathname.includes("/services/") ? "../" : "";
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function setAttr(selector, attr, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.setAttribute(attr, value);
  });
}

function hydrateBrandLockups() {
  document.querySelectorAll(".brand [data-brand]").forEach((node) => {
    const [rapid = "Rapid", restore = "Restore", ...rest] = siteConfig.company.split(" ");
    node.classList.add("brand-name");
    node.innerHTML = `
      <span class="brand-main"><span>${rapid}</span> <span>${restore}</span></span>
      <span class="brand-sub">${rest.join(" ") || "Connect"}</span>`;
  });
}

function hydrateConfig() {
  setText("[data-brand]", siteConfig.company);
  hydrateBrandLockups();
  setText("[data-email]", siteConfig.email);
  setText("[data-website]", siteConfig.domain);
  setText("[data-phone]", siteConfig.phone);
  setText("[data-phone-label]", siteConfig.phoneLabel);
  setText("[data-address]", siteConfig.address);
  setText("[data-footer-company-line]", siteConfig.footerCompanyLine);
  setText("[data-footer-text]", siteConfig.footerText);
  setText("[data-copyright]", siteConfig.copyright);
  setAttr("[data-email-href]", "href", `mailto:${siteConfig.email}`);
  setAttr("[data-phone-href]", "href", `tel:${siteConfig.phoneHref}`);
  setAttr("[data-website-href]", "href", siteConfig.website);
}

function hydrateServiceLinks() {
  const prefix = pathPrefix();
  document.querySelectorAll("[data-service-links]").forEach((list) => {
    list.innerHTML = servicePages
      .map((item) => `<li><a href="${prefix}${item.href}">${item.label}<i data-lucide="arrow-up-right"></i></a></li>`)
      .join("");
  });
}

function initServiceDropdown() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  const isServicePage = current === "services.html" || servicePages.some((item) => item.href === current);
  const desktopServicesLink = document.querySelector('.nav-links a[href$="services.html"]');
  const mobileServicesLink = document.querySelector('.mobile-links a[href$="services.html"]');
  const serviceItems = servicePages
    .map((item) => `<a href="${pathPrefix()}${item.href}">${item.label}<i data-lucide="arrow-up-right"></i></a>`)
    .join("");

  if (desktopServicesLink && !document.querySelector("[data-services-dropdown]")) {
    const dropdown = document.createElement("div");
    dropdown.className = "nav-dropdown";
    dropdown.setAttribute("data-services-dropdown", "");
    dropdown.innerHTML = `
      <a class="nav-dropdown-trigger" href="${pathPrefix()}services.html"${isServicePage ? ' aria-current="page"' : ""}>
        <span>Services</span>
        <i data-lucide="chevron-down"></i>
      </a>
      <div class="nav-dropdown-menu" aria-label="Service pages">
        <a class="nav-dropdown-overview" href="${pathPrefix()}services.html">All Services<i data-lucide="layout-grid"></i></a>
        ${serviceItems}
      </div>`;
    desktopServicesLink.replaceWith(dropdown);
  }

  if (mobileServicesLink && !document.querySelector("[data-mobile-services]")) {
    const mobileDropdown = document.createElement("div");
    mobileDropdown.className = "mobile-services";
    mobileDropdown.setAttribute("data-mobile-services", "");
    mobileDropdown.innerHTML = `
      <button class="mobile-services-toggle" type="button" aria-expanded="false">
        <span>Services</span>
        <i data-lucide="chevron-down"></i>
      </button>
      <div class="mobile-services-panel">
        <a href="${pathPrefix()}services.html">All Services</a>
        ${serviceItems}
      </div>`;
    mobileServicesLink.replaceWith(mobileDropdown);

    const button = mobileDropdown.querySelector(".mobile-services-toggle");
    button?.addEventListener("click", () => {
      const isOpen = mobileDropdown.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  }
}

function ensureFooterGrid() {
  document.querySelectorAll(".site-footer .container").forEach((container) => {
    if (container.querySelector(".footer-grid")) return;
    const grid = document.createElement("div");
    grid.className = "footer-grid";
    grid.innerHTML = `
      <div>
        <a class="brand" href="${pathPrefix()}index.html">
          <span class="brand-mark"><i data-lucide="droplets"></i></span>
          <span data-brand></span>
        </a>
        <p data-footer-text></p>
        <p data-footer-company-line></p>
      </div>
      <div>
        <h3 class="footer-title">Pages</h3>
        <div class="footer-links">
          <a href="${pathPrefix()}index.html">Home</a>
          <a href="${pathPrefix()}services.html">Services</a>
          <a href="${pathPrefix()}about.html">About</a>
          <a href="${pathPrefix()}contact.html">Contact</a>
        </div>
      </div>
      <div>
        <h3 class="footer-title">Services</h3>
        <div class="footer-links">
          <a href="${pathPrefix()}water-extraction.html">Water Extraction</a>
          <a href="${pathPrefix()}structural-drying.html">Structural Drying</a>
          <a href="${pathPrefix()}sewage-cleanup.html">Sewage Cleanup</a>
        </div>
      </div>
      <div>
        <h3 class="footer-title">Contact</h3>
        <div class="footer-links">
          <a data-phone data-phone-href></a>
          <a data-email data-email-href></a>
          <a data-website data-website-href></a>
        </div>
      </div>`;
    const disclaimer = container.querySelector(".disclaimer");
    container.insertBefore(grid, disclaimer || container.firstChild);
  });
}

function initHeader() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-mobile-panel]");
  const close = document.querySelector("[data-menu-close]");
  const current = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("a[data-nav]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.endsWith(current)) {
      link.setAttribute("aria-current", "page");
    }
  });

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const openMenu = () => {
    if (!panel) return;
    panel?.classList.add("is-open");
    panel?.setAttribute("aria-hidden", "false");
    toggle?.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  };
  const closeMenu = () => {
    if (!panel) return;
    panel?.classList.remove("is-open");
    panel?.setAttribute("aria-hidden", "true");
    toggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  toggle?.setAttribute("type", "button");
  toggle?.setAttribute("aria-expanded", "false");
  panel?.setAttribute("aria-hidden", "true");

  let pointerHandledToggle = false;

  const handleToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();
    panel?.classList.contains("is-open") ? closeMenu() : openMenu();
  };

  toggle?.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    pointerHandledToggle = true;
    handleToggle(event);
    window.setTimeout(() => {
      pointerHandledToggle = false;
    }, 350);
  });
  toggle?.addEventListener("click", (event) => {
    if (pointerHandledToggle) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    handleToggle(event);
  });
  close?.addEventListener("click", closeMenu);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel?.classList.contains("is-open")) closeMenu();
  });
  panel?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
}

function initMotion() {
  const isMobileMotion = window.matchMedia("(max-width: 720px), (pointer: coarse)").matches;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal, .reveal-left, .reveal-right").forEach((el) => {
      const delay = isMobileMotion ? Math.min(Number(el.dataset.delay || 0), 0.08) : Number(el.dataset.delay || 0);
      gsap.to(el, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: isMobileMotion ? 0.45 : 1.15,
        delay,
        ease: isMobileMotion ? "power1.out" : "power3.out",
        scrollTrigger: {
          trigger: el,
          start: isMobileMotion ? "top 92%" : "top 82%",
          once: true,
        },
      });
    });

    if (!isMobileMotion) {
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax || 8),
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }
  } else {
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
  }

  if (window.Lenis && !isMobileMotion) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const run = (node) => {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    const decimals = Number(node.dataset.decimals || 0);
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.counted) return;
        entry.target.dataset.counted = "true";
        run(entry.target);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initAccordions() {
  document.querySelectorAll(".accordion").forEach((accordion) => {
    accordion.querySelectorAll(".accordion-button").forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const isOpen = item.classList.contains("is-open");
        accordion.querySelectorAll(".accordion-item").forEach((sibling) => sibling.classList.remove("is-open"));
        item.classList.toggle("is-open", !isOpen);
      });
    });
  });
}

function initServiceFilter() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-service-card]");
  if (!buttons.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      cards.forEach((card) => {
        card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none";
      });
    });
  });
}

function initFloatingAction() {
  if (!siteConfig.phoneHref || document.querySelector("[data-floating-action]")) return;

  const button = document.createElement("a");
  button.className = "floating-action";
  button.href = `tel:${siteConfig.phoneHref}`;
  button.setAttribute("aria-label", `Call ${siteConfig.company}`);
  button.setAttribute("data-floating-action", "");
  button.innerHTML = `<i data-lucide="phone-call"></i><span>Call</span>`;
  document.body.appendChild(button);
  document.body.classList.add("has-floating-action");

  const syncFloatingAction = () => {
    button.classList.toggle("is-visible", window.scrollY > 32);
  };

  syncFloatingAction();
  window.addEventListener("scroll", syncFloatingAction, { passive: true });
}

function initForms() {
  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    const modal = document.querySelector("[data-success-modal]");
    const dialog = modal?.querySelector(".confirm-dialog");
    const successCopy = modal?.querySelector("[data-success-copy]");
    const closeButtons = modal ? modal.querySelectorAll("[data-modal-close]") : [];
    let lastFocusedElement = null;

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      lastFocusedElement?.focus?.();
    };

    const openModal = () => {
      if (!modal) return;
      lastFocusedElement = document.activeElement;
      if (successCopy) {
        successCopy.textContent = `Thanks. ${siteConfig.company} received your message. We may use ${siteConfig.email} or the phone number provided to follow up about the water damage details you shared. Before hiring anyone, confirm license, insurance, scope, and pricing directly.`;
      }
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      window.setTimeout(() => dialog?.focus(), 40);
    };

    closeButtons.forEach((button) => button.addEventListener("click", closeModal));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal?.classList.contains("is-open")) {
        closeModal();
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const message = form.querySelector(".success-message");
      const submitButton = form.querySelector('button[type="submit"]');
      const action = form.getAttribute("action");
      const method = form.getAttribute("method") || "POST";

      if (message) {
        message.textContent = "";
        message.classList.remove("is-visible", "is-error");
      }

      submitButton?.setAttribute("disabled", "disabled");

      try {
        if (action) {
          const response = await fetch(action, {
            method,
            body: new FormData(form),
            headers: {
              Accept: "application/json",
              "X-Requested-With": "XMLHttpRequest",
            },
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok || data.success === false) {
            throw new Error(data.message || "The request could not be sent right now.");
          }
        }

        if (message) {
          message.textContent = `Request submitted. ${siteConfig.company} received the details and will use the contact information provided for follow-up.`;
          message.classList.add("is-visible");
        }
        form.reset();
        openModal();
      } catch (error) {
        if (message) {
          message.textContent = error.message || "The request could not be sent right now. Please call or email us directly.";
          message.classList.add("is-visible", "is-error");
        }
      } finally {
        submitButton?.removeAttribute("disabled");
      }
    });
  });
}

function initCookieBanner() {
  const storageKey = "rrc_cookie_choice";
  let savedChoice = null;

  try {
    savedChoice = window.localStorage.getItem(storageKey);
  } catch (error) {
    savedChoice = null;
  }

  if (savedChoice || document.querySelector("[data-cookie-banner]")) return;

  const banner = document.createElement("section");
  banner.className = "cookie-banner";
  banner.setAttribute("data-cookie-banner", "");
  banner.setAttribute("aria-label", "Cookie notice");
  banner.innerHTML = `
    <div>
      <strong>Cookie notice</strong>
      <p>We use essential browser storage and may use analytics-style technologies to keep this site working, understand service page use, and improve water damage request routing.</p>
      <a href="${pathPrefix()}cookie.html">Cookie Policy</a>
    </div>
    <div class="cookie-actions">
      <button class="btn ghost" type="button" data-cookie-choice="essential">Essential only</button>
      <button class="btn" type="button" data-cookie-choice="accepted">Accept</button>
    </div>`;

  const saveChoice = (choice) => {
    try {
      window.localStorage.setItem(storageKey, choice);
    } catch (error) {
      document.cookie = `${storageKey}=${encodeURIComponent(choice)}; path=/; max-age=15552000; SameSite=Lax`;
    }
    banner.classList.remove("is-visible");
    window.setTimeout(() => banner.remove(), 260);
  };

  banner.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => saveChoice(button.dataset.cookieChoice || "essential"));
  });

  document.body.appendChild(banner);
  window.setTimeout(() => banner.classList.add("is-visible"), 80);
}

document.addEventListener("DOMContentLoaded", () => {
  ensureFooterGrid();
  hydrateConfig();
  hydrateServiceLinks();
  initServiceDropdown();
  initHeader();
  initMotion();
  initCounters();
  initAccordions();
  initServiceFilter();
  initFloatingAction();
  initForms();
  initCookieBanner();
  if (window.lucide) window.lucide.createIcons();
});
