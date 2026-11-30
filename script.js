const SOLUTIONS_DATA = [
  {
    id: "cctv",
    title: "IP CCTV/Analog CCTV Solutions",
    category: "security",
    categoryLabel: "Security & Surveillance",
    summary:
      "High-definition perimeter and indoor surveillance systems engineered with AI video analytics, low-light color imaging, and centralized multi-site NVR/DVR recording.",
    highlights: ["4K PoE+ IP Cameras", "H.265+ Compression", "ANPR & Perimeter AI", "ONVIF Compliant"],
    overview:
      "Jay Electronics Pvt Ltd deploys scalable IP and HD-Analog surveillance architectures tailored for high-security industrial facilities, corporate campuses, and retail chains with encrypted remote monitoring.",
    hardware: [
      "4K / 5MP / 2MP Dome, Bullet & Motorized Varifocal Cameras",
      "High-Speed 25x–36x Optical Zoom PTZ & Thermal Cameras",
      "ANPR (Automatic Number Plate Recognition) Gate Cameras",
      "Enterprise Multi-Bay NVRs, Hybrid DVRs & RAID Storage",
      "Centralized Video Management Software (VMS) & Video Walls"
    ],
    standards: [
      "PoE / PoE+ (IEEE 802.3af/at) single-cable power & data",
      "Smart H.265+ bandwidth & storage optimization",
      "ColorVu / Starlight low-light & True WDR (120dB) sensors",
      "IP67 weatherproof & IK10 vandal-resistant housings",
      "ONVIF Profile S/G/T interoperability"
    ],
    useCases: [
      "Manufacturing Plants & Warehouses",
      "Corporate IT Parks",
      "Gated Residential Townships",
      "Retail Chains & Banking Branches"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"/><path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"/><path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"/></svg>`
  },
  {
    id: "networking",
    title: "LAN/WAN Networking",
    category: "networking",
    categoryLabel: "Networking & Cabling",
    summary:
      "Resilient, high-throughput enterprise switching, routing, next-gen firewall security, and seamless Wi-Fi 6/6E wireless coverage for mission-critical operations.",
    highlights: ["L2/L3 Managed Switches", "Wi-Fi 6 / 6E Access Points", "SD-WAN & Dual-ISP", "Next-Gen Firewalls"],
    overview:
      "We architect zero-downtime local and wide-area networks featuring VLAN micro-segmentation, redundant fiber uplinks, automated WAN failover, and centralized cloud/on-premise controller management.",
    hardware: [
      "Core L3 & Access L2 Managed PoE+ Gigabit/10G Switches",
      "Enterprise Multi-WAN Routers & SD-WAN Appliances",
      "Next-Generation Firewalls (NGFW) with IPS/IDS & VPN",
      "High-Density Indoor & Outdoor Wi-Fi 6 / 6E Access Points",
      "Hardware & Cloud Wireless LAN Controllers"
    ],
    standards: [
      "802.1Q VLAN segmentation & QoS voice/video prioritization",
      "Dual-WAN load balancing & automatic ISP failover",
      "Site-to-Site IPSec & SSL encrypted remote VPN tunnels",
      "WPA3-Enterprise & 802.1X RADIUS authentication",
      "STP / RSTP / LACP link aggregation redundancy"
    ],
    useCases: [
      "Multi-Floor Corporate Offices",
      "Universities & Educational Campuses",
      "Hospitals & Healthcare Centers",
      "Logistics & Fulfillment Hubs"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`
  },
  {
    id: "epabx",
    title: "EPABX/IP-PBX System",
    category: "communication",
    categoryLabel: "Communication",
    summary:
      "Unified voice communication platforms bridging traditional analog/PRI lines with modern SIP trunks, multi-level IVR auto-attendants, and IP desk endpoints.",
    highlights: ["VoIP / SIP Trunks", "Multi-Level IVR", "Call Recording & Logs", "Hybrid PRI/GSM"],
    overview:
      "Streamline internal extensions and customer call routing with hybrid EPABX and pure IP-PBX servers supporting remote softphone mobility, intercom paging, and CRM call logging.",
    hardware: [
      "On-Premise IP-PBX Servers & Hybrid Digital EPABX Systems",
      "Enterprise PoE IP Desk Phones & Executive Video Phones",
      "PRI (E1/T1), FXO/FXS Analog & Multi-SIM GSM Gateways",
      "DECT Wireless Handsets & Conference Spider Phones",
      "Voice Logger & Call Accounting Server Modules"
    ],
    standards: [
      "SIP v2.0 (RFC 3261) & RTP/SRTP voice encryption",
      "G.711, G.722 HD Voice & G.729 wideband codecs",
      "Multi-level IVR, time-based routing & call queuing",
      "Branch-to-branch zero-cost VoIP trunking",
      "PMS (Property Management System) integration for hotels"
    ],
    useCases: [
      "Hotels & Hospitality Resorts",
      "BPOs & Customer Support Centers",
      "Multi-Specialty Hospitals",
      "Corporate Headquarters"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
  },
  {
    id: "av",
    title: "Audio/Video Solutions",
    category: "av-display",
    categoryLabel: "Audio/Visual & LED",
    summary:
      "Turnkey boardroom video conferencing, interactive smart classrooms, acoustic DSP audio processing, and zone-based Public Address (PA) systems.",
    highlights: ["4K Video Conferencing", "Interactive Flat Panels", "DSP & Dante Audio", "Zone PA Systems"],
    overview:
      "We transform conference rooms, auditoriums, and commercial venues into frictionless collaboration environments with one-touch wireless presentation, auto-tracking cameras, and crystal-clear speech reinforcement.",
    hardware: [
      "4K Auto-Tracking PTZ Video Conferencing Bars & Codecs",
      "65\" to 98\" 4K UHD Interactive Flat Panels (IFP)",
      "Digital Signal Processors (DSP), Matrix Switchers & Amplifiers",
      "Ceiling Beamforming Microphones, Line Arrays & PA Speakers",
      "Wireless BYOD Presentation Dongles & Touch Room Schedulers"
    ],
    standards: [
      "4K@60Hz 4:4:4 HDMI 2.0 & HDBaseT long-distance AV transport",
      "Dante & AES67 networked digital audio over Ethernet",
      "Acoustic Echo Cancellation (AEC) & Automatic Noise Reduction",
      "Native Zoom Rooms, Microsoft Teams & Google Meet compatibility",
      "EN 54 compliant emergency voice evacuation PA zoning"
    ],
    useCases: [
      "Executive Boardrooms & Huddle Rooms",
      "Auditoriums & Townhall Arenas",
      "Smart Classrooms & Training Centers",
      "Shopping Malls & Airports"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
  },
  {
    id: "cabling",
    title: "Structured LAN/Telecom Cabling",
    category: "networking",
    categoryLabel: "Networking & Cabling",
    summary:
      "Standards-compliant Cat6/Cat6A copper, Single-Mode/Multi-Mode optical fiber backbones, precision fusion splicing, and Fluke-certified server rack builds.",
    highlights: ["Cat6 / Cat6A UTP & STP", "Single & Multi-Mode OFC", "Fluke Certification", "42U Server Racks"],
    overview:
      "A reliable network starts at Layer 1. Our certified cabling engineers execute neat pathway routing, color-coded patch panels, fiber LIU terminations, and complete Fluke DTX/DSX certification reports.",
    hardware: [
      "Cat6 & Cat6A UTP / Shielded STP LSZH Copper Cables",
      "6-Core, 12-Core & 24-Core Armoured Single-Mode / Multi-Mode Fiber",
      "24/48-Port Loaded Patch Panels, Keystone Jacks & Faceplates",
      "Rack-Mount & Wall-Mount Fiber LIUs, Pigtails & Couplers",
      "Floor-Standing 42U/36U/24U Server Racks with PDUs & Cable Managers"
    ],
    standards: [
      "ANSI/TIA-568.2-D & ISO/IEC 11801 structured cabling compliance",
      "10GBASE-T (10 Gbps) certification up to 100 meters on Cat6A",
      "OTDR & Fluke Penta-Scanner link certification reporting",
      "LSZH (Low Smoke Zero Halogen) fire-safety jacket compliance",
      "Structured color-coding & heat-shrink ferrule labeling"
    ],
    useCases: [
      "Data Centers & Server Rooms",
      "Commercial IT & BPO Buildings",
      "Industrial Campus Fiber Backbones",
      "Government & Defense Facilities"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2 2 0 0 1-2-2V5h6v2a2 2 0 0 1-2 2Z"/><path d="M3 5V3"/><path d="M7 5V3"/><path d="M19 15V6.5a3.5 3.5 0 0 0-7 0v11a3.5 3.5 0 0 1-7 0V9"/><path d="M17 21v-2"/><path d="M21 21v-2"/><path d="M22 19h-6v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Z"/></svg>`
  },
  {
    id: "led",
    title: "ACTIVE LED BOARD System",
    category: "av-display",
    categoryLabel: "Audio/Visual & LED",
    summary:
      "Seamless ultra-bright indoor fine-pitch LED video walls and IP65 weatherproof outdoor digital billboards with cloud content scheduling.",
    highlights: ["P1.5 to P10 Pixel Pitch", "3840Hz+ Refresh Rate", "IP65 Outdoor Rated", "Cloud CMS Control"],
    overview:
      "Deliver high-impact brand visuals, real-time KPI dashboards, and outdoor digital signage with modular die-cast aluminum LED cabinets engineered for zero-bezel uniformity and 100,000-hour lifespan.",
    hardware: [
      "Indoor Fine-Pitch SMD LED Cabinets (P1.5, P1.8, P2.5, P3, P4)",
      "Outdoor High-Brightness IP65 LED Billboards (P4, P6, P8, P10)",
      "4K Video Wall Controllers, Sending Cards & Fiber Converters",
      "Front-Serviceable Magnetic LED Modules & Redundant Power Supplies",
      "Cloud & LAN Digital Signage CMS Media Players"
    ],
    standards: [
      "Ultra-high refresh rate (>= 3840Hz) for flicker-free camera capture",
      "High brightness: 800–1,200 nits (Indoor) / 5,500–7,500 nits (Outdoor)",
      "IP65 front & IP54 rear weatherproof dust/rain protection",
      "160° horizontal & vertical wide viewing angles",
      "Automated ambient brightness sensor & remote health telemetry"
    ],
    useCases: [
      "Corporate Reception Lobbies & Experience Centers",
      "Outdoor Commercial Hoardings & Retail Facades",
      "Command & Control Monitoring Rooms",
      "Stadiums, Auditoriums & Event Arenas"
    ],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`
  }
];

// DOM References
const solutionsGrid = document.getElementById("solutionsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const resetCatalogBtn = document.getElementById("resetCatalogBtn");

const specModal = document.getElementById("specModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDismissBtn = document.getElementById("modalDismissBtn");
const modalInquireBtn = document.getElementById("modalInquireBtn");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const rfqForm = document.getElementById("rfqForm");
const formSuccess = document.getElementById("formSuccess");

let activeCategory = "all";
let searchQuery = "";
let activeModalService = null;

// Render Solution Cards
function renderSolutions() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = SOLUTIONS_DATA.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    if (!matchesCategory) return false;

    if (!query) return true;

    const searchableBlob = [
      item.title,
      item.categoryLabel,
      item.summary,
      ...item.highlights,
      ...item.hardware,
      ...item.standards,
      ...item.useCases
    ]
      .join(" ")
      .toLowerCase();

    return searchableBlob.includes(query);
  });

  resultsCount.textContent = `Showing ${filtered.length} of ${SOLUTIONS_DATA.length} enterprise solutions`;

  if (filtered.length === 0) {
    solutionsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  solutionsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="service-card" data-service-id="${item.id}">
        <div>
          <div class="card-top">
            <div class="service-icon" aria-hidden="true">${item.icon}</div>
            <span class="category-pill">${item.categoryLabel}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="service-summary">${item.summary}</p>
          <div class="spec-tags">
            ${item.highlights.map((tag) => `<span class="spec-tag">${tag}</span>`).join("")}
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary view-specs-btn" data-id="${item.id}">
            View Specifications
          </button>
          <button type="button" class="btn btn-primary quick-quote-btn" data-title="${item.title}">
            Get Quote
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// Open Technical Specification Modal
function openModal(serviceId) {
  const service = SOLUTIONS_DATA.find((s) => s.id === serviceId);
  if (!service) return;

  activeModalService = service;

  document.getElementById("modalCategory").textContent = service.categoryLabel;
  document.getElementById("modalTitle").textContent = service.title;
  document.getElementById("modalOverview").textContent = service.overview;

  document.getElementById("modalHardware").innerHTML = service.hardware
    .map((hw) => `<li>${hw}</li>`)
    .join("");

  document.getElementById("modalStandards").innerHTML = service.standards
    .map((st) => `<li>${st}</li>`)
    .join("");

  document.getElementById("modalUseCases").innerHTML = service.useCases
    .map((uc) => `<span class="usecase-tag">${uc}</span>`)
    .join("");

  specModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeModal() {
  specModal.classList.add("hidden");
  document.body.style.overflow = "";
  activeModalService = null;
}

// Pre-select vertical in RFQ form and scroll smoothly
function inquireForService(serviceTitle) {
  closeModal();

  const checkboxes = document.querySelectorAll('input[name="verticals"]');
  checkboxes.forEach((cb) => {
    if (cb.value === serviceTitle) {
      cb.checked = true;
    }
  });

  const contactSection = document.getElementById("contact");
  contactSection.scrollIntoView({ behavior: "smooth" });

  const fieldset = document.getElementById("verticalsFieldset");
  fieldset.classList.add("highlight-pulse");
  setTimeout(() => fieldset.classList.remove("highlight-pulse"), 1800);
}

// Event Listeners: Category Filter Tabs
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderSolutions();
  });
});

// Event Listeners: Search Input
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  clearSearchBtn.classList.toggle("hidden", searchQuery.length === 0);
  renderSolutions();
});

clearSearchBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  searchInput.focus();
  renderSolutions();
});

resetCatalogBtn.addEventListener("click", () => {
  activeCategory = "all";
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  filterBtns.forEach((b) => {
    const isAll = b.dataset.category === "all";
    b.classList.toggle("active", isAll);
    b.setAttribute("aria-selected", String(isAll));
  });
  renderSolutions();
});

// Event Delegation for Solution Cards
solutionsGrid.addEventListener("click", (e) => {
  const specsBtn = e.target.closest(".view-specs-btn");
  if (specsBtn) {
    openModal(specsBtn.dataset.id);
    return;
  }

  const quoteBtn = e.target.closest(".quick-quote-btn");
  if (quoteBtn) {
    inquireForService(quoteBtn.dataset.title);
  }
});

// Modal Controls
closeModalBtn.addEventListener("click", closeModal);
modalDismissBtn.addEventListener("click", closeModal);
modalInquireBtn.addEventListener("click", () => {
  if (activeModalService) {
    inquireForService(activeModalService.title);
  }
});

specModal.addEventListener("click", (e) => {
  if (e.target === specModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !specModal.classList.contains("hidden")) {
    closeModal();
  }
});

// Mobile Navigation Toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Form Validation & RFQ Submission
function setFieldError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

rfqForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.classList.add("hidden");

  const fullName = document.getElementById("fullName").value.trim();
  const companyName = document.getElementById("companyName").value.trim();
  const workEmail = document.getElementById("workEmail").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();
  const projectType = document.getElementById("projectType").value;
  const siteCity = document.getElementById("siteCity").value.trim();
  const selectedVerticals = Array.from(
    document.querySelectorAll('input[name="verticals"]:checked')
  ).map((cb) => cb.value);

  let isValid = true;

  if (fullName.length < 2) {
    setFieldError("fullNameError", "Please enter your full name.");
    isValid = false;
  } else {
    setFieldError("fullNameError", "");
  }

  if (companyName.length < 2) {
    setFieldError("companyNameError", "Please enter your company or organization name.");
    isValid = false;
  } else {
    setFieldError("companyNameError", "");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(workEmail)) {
    setFieldError("workEmailError", "Please enter a valid work email address.");
    isValid = false;
  } else {
    setFieldError("workEmailError", "");
  }

  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phoneNumber)) {
    setFieldError("phoneNumberError", "Enter a valid 10-digit Indian mobile number.");
    isValid = false;
  } else {
    setFieldError("phoneNumberError", "");
  }

  if (selectedVerticals.length === 0) {
    setFieldError("verticalsError", "Please select at least one solution vertical.");
    isValid = false;
  } else {
    setFieldError("verticalsError", "");
  }

  if (!isValid) return;

  const refId = `JE-${Date.now().toString().slice(-6)}`;
  const locationText = siteCity ? ` for <strong>${siteCity}</strong>` : "";

  formSuccess.innerHTML = `
    <strong>Inquiry Logged (Ref #${refId})</strong><br />
    Thank you, <strong>${fullName}</strong> (${companyName}). Our pre-sales team has received your
    <strong>${projectType}</strong> request${locationText} covering:
    <em>${selectedVerticals.join(", ")}</em>. We will contact you at <strong>${workEmail}</strong>
    within 1 business day.
  `;
  formSuccess.classList.remove("hidden");
  rfqForm.reset();
});

// Initial Render
renderSolutions();