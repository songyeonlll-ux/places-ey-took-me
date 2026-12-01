// Places EY Took Me
// Edit `site` and `trips`. The page is rendered from this list.
//
// verified is for maintaining the dataset. It is never shown.
//   true   confirmed dates, client, or place
//   false  approximate, or a date is still TBD
//
// render: false keeps a stop in the file and off the page.
// Tags drive the filters. A stop can carry more than one.
//   undergrad, internship, sap, studio, client-travel, internal, next
// "next" is the chapter after EY and is left out of the EY stats.

const site = {
  passenger: "Songyeon Lim",
  journey: "EY",
  finalDestination: "Nashville",
  // Summer-program dates are still TBD, so a precise year count would be a guess.
  // This is the figure from the farewell, not a computed span.
  yearsLabel: "5+",
  tagline: "5+ years, a lot of PowerPoints, and quite a few boarding passes."
};

const trips = [
  // TODO: Add the FIN program date, then set verified: true.
  {
    id: "fin-chicago",
    city: "Chicago",
    state: "IL",
    date: null,
    dateLabel: "TBD",
    year: null,
    era: "Undergraduate",
    title: "FIN Summer Undergraduate Program",
    kicker: "Prologue",
    program: "FIN Summer Undergraduate Program",
    engagement: null,
    client: null,
    organization: null,
    industry: "EY Summer Program",
    role: "Undergraduate",
    type: "program",
    tags: ["undergrad"],
    homeBase: false,
    context: null,
    note: "Where the EY journey started.",
    highlights: null,
    mapLabel: "Chicago",
    abbr: "CHI",
    stamp: "TBD",
    lat: 41.8781,
    lon: -87.6298,
    order: 1,
    verified: false
  },

  // TODO: Add the WIT program date, then set verified: true.
  {
    id: "wit-hoboken",
    city: "Hoboken",
    state: "NJ",
    date: null,
    dateLabel: "TBD",
    year: null,
    era: "Undergraduate",
    title: "Women in Technology (WIT) Summer Undergraduate Program",
    kicker: "Prologue",
    program: "Women in Technology (WIT) Summer Undergraduate Program",
    engagement: null,
    client: null,
    organization: null,
    industry: "EY Summer Program",
    role: "Undergraduate",
    type: "program",
    tags: ["undergrad"],
    homeBase: false,
    context: null,
    note: "Before the client travel came the summer programs.",
    highlights: null,
    mapLabel: "Hoboken",
    abbr: "HOB",
    stamp: "TBD",
    lat: 40.7433,
    lon: -74.0324,
    order: 2,
    verified: false
  },

  // TODO: Add internship city
  // TODO: Add internship year
  // TODO: Add client/industry if applicable
  // Hidden until `city` is filled in. Then set render: true.
  {
    id: "ey-internship",
    render: false,
    city: null,
    state: null,
    date: null,
    dateLabel: null,
    year: null,
    era: "Internship",
    title: null,
    kicker: "Internship",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: null,
    role: null,
    type: "internship",
    tags: ["internship"],
    homeBase: false,
    context: null,
    note: null,
    highlights: null,
    mapLabel: null,
    abbr: null,
    stamp: null,
    lat: null,
    lon: null,
    order: 3,
    verified: false
  },

  // APPROXIMATE — known EY Hoboken activity is about 2021–2022.
  // Separate from the earlier WIT summer. This is the return, as staff.
  {
    id: "hoboken-sap",
    city: "Hoboken",
    state: "NJ",
    date: null,
    dateLabel: "2021–2022",
    year: 2021,
    era: "SAP Technology Consulting",
    title: "SAP Technology Consulting",
    kicker: "EY office",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: "Technology / SAP",
    role: null,
    type: "office",
    tags: ["sap", "internal"],
    homeBase: false,
    context: "SAP community / EY Hoboken",
    note: null,
    highlights: null,
    mapLabel: "Hoboken · SAP",
    abbr: "HOB",
    stamp: "2021–22",
    echoes: "wit-hoboken",
    lat: 40.7433,
    lon: -74.0324,
    order: 4,
    verified: false
  },

  // APPROXIMATE — early EY career through about 2024.
  // One Manhattan West / Hudson Yards, the NYC office of that era.
  // Tagged sap and studio because the era crosses both.
  {
    id: "nyc-home",
    city: "New York City",
    state: "NY",
    date: null,
    dateLabel: "Early career – 2024",
    year: null,
    era: "SAP Technology Consulting → Digital Product & Strategy",
    title: "One Manhattan West",
    kicker: "Home base",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: "Multiple",
    role: null,
    type: "home",
    tags: ["sap", "studio", "internal"],
    homeBase: true,
    context: "EY NYC / One Manhattan West era",
    note: null,
    highlights: null,
    mapLabel: "New York",
    abbr: "NYC",
    stamp: "–2024",
    lat: 40.7524,
    lon: -73.9998,
    order: 5,
    verified: false
  },

  // APPROXIMATE — home office about 2024–2026, after New York.
  // City placement, not a specific building.
  {
    id: "nashville-home",
    city: "Nashville",
    state: "TN",
    date: null,
    dateLabel: "2024–2026",
    year: null,
    era: "Digital Product & Strategy / Studio+",
    title: "Home office",
    kicker: "Home base",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: "Multiple",
    role: null,
    type: "home",
    tags: ["studio", "internal"],
    homeBase: true,
    presence: "anchor",
    context: "Home office after relocating from New York",
    note: null,
    highlights: null,
    mapLabel: "Nashville",
    abbr: "BNA",
    stamp: "2024–26",
    lat: 36.1627,
    lon: -86.7816,
    order: 6,
    verified: false
  },

  // VERIFIED month. The day of the month was not specified.
  // This site is public. The client is described by industry, not named.
  {
    id: "orlando-client",
    city: "Orlando",
    state: "FL",
    date: "2026-06",
    dateLabel: "June 2026",
    year: 2026,
    era: "Digital Product & Strategy / Studio+",
    title: "Theme park & hospitality client",
    kicker: "Client travel",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: "Theme Parks / Hospitality / Entertainment / Travel",
    role: null,
    type: "client-travel",
    tags: ["studio", "client-travel"],
    homeBase: false,
    context: null,
    note: "Turns out consulting can take you somewhere with roller coasters.",
    highlights: null,
    mapLabel: "Orlando",
    abbr: "MCO",
    stamp: "2026",
    lat: 28.5384,
    lon: -81.3789,
    order: 7,
    verified: true
  },

  // VERIFIED — November 10–12, 2026.
  // A separate Chicago from the FIN summer. The repeat is the point.
  // This site is public. No client or engagement name.
  {
    id: "chicago-2026",
    city: "Chicago",
    state: "IL",
    date: "2026-11-10",
    dateEnd: "2026-11-12",
    dateLabel: "Nov. 10–12, 2026",
    year: 2026,
    era: "Studio+ / Final EY Chapter",
    title: "Contact center transformation",
    kicker: "Client travel",
    program: null,
    engagement: null,
    client: null,
    organization: null,
    industry: "Automotive Services",
    role: "Process & SOP Lead",
    type: "client-travel",
    tags: ["studio", "client-travel"],
    homeBase: false,
    context: "Team co-location",
    note: "One of the final EY trips.",
    highlights: [
      "Customer journey redesign",
      "Process mapping",
      "KPI / target definition",
      "SOP development",
      "Roles and decision rights"
    ],
    mapLabel: "Chicago ’26",
    abbr: "CHI",
    stamp: "2026",
    echoes: "fin-chicago",
    lat: 41.8781,
    lon: -87.6298,
    order: 8,
    verified: true
  },

  // After EY. No start date was provided, so none is shown.
  // Same city as the Nashville home base. Different chapter.
  {
    id: "udig-nashville",
    city: "Nashville",
    state: "TN",
    date: null,
    dateLabel: null,
    year: null,
    era: "Next chapter",
    title: "Product Strategy",
    kicker: "Next stop",
    program: null,
    engagement: null,
    client: null,
    organization: "UDig",
    industry: null,
    role: "Product Strategy",
    type: "next",
    tags: ["next"],
    homeBase: false,
    context: null,
    note: "Same home base. New adventure.",
    highlights: null,
    mapLabel: "Next",
    abbr: "BNA",
    stamp: "Next",
    lat: 36.1627,
    lon: -86.7816,
    order: 9,
    verified: true
  }
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "undergrad", label: "Undergrad Programs" },
  { id: "internship", label: "Internship" },
  { id: "sap", label: "SAP" },
  { id: "studio", label: "Product / Studio+" },
  { id: "client-travel", label: "Client Travel" },
  { id: "internal", label: "Internal EY" }
];

const MAP_W = 1000;
const MAP_H = 620;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const shown = trips
  .filter((trip) => trip.render !== false && trip.city && trip.state && trip.lat != null && trip.lon != null)
  .sort((a, b) => a.order - b.order);

const byId = Object.fromEntries(trips.map((trip) => [trip.id, trip]));

let filterId = "all";
let activeId = null;
let pinnedId = null;
let opened = false;
let played = false;
let renderedDetailId = Symbol("empty");
let hoverTimer = 0;

const svgNS = "http://www.w3.org/2000/svg";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function hasText(value) {
  return value != null && String(value).trim() !== "";
}

function redundant(a, b) {
  if (!hasText(a) || !hasText(b)) return false;
  const left = String(a).toLowerCase();
  const right = String(b).toLowerCase();
  return left.includes(right) || right.includes(left);
}

function matches(trip) {
  if (filterId === "all") return true;
  return (trip.tags || []).includes(filterId);
}

function accentOf(trip) {
  if (trip.type === "next") return "next";
  const tags = trip.tags || [];
  if (tags.includes("undergrad")) return "undergrad";
  if (tags.includes("client-travel")) return "client";
  if (tags.includes("sap")) return "sap";
  if (tags.includes("studio")) return "studio";
  return "internal";
}

function formatCoords(lat, lon) {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(1)}° ${ns}   ${Math.abs(lon).toFixed(1)}° ${ew}`;
}

function createProjector(rings, width, height, pad) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const phi1 = rad(29.5);
  const phi2 = rad(45.5);
  const phi0 = rad(37.5);
  const lam0 = rad(-96);
  const n = 0.5 * (Math.sin(phi1) + Math.sin(phi2));
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
  const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;

  function raw(lon, lat) {
    const phi = rad(lat);
    const lam = rad(lon);
    const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
    const theta = n * (lam - lam0);
    return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)];
  }

  const samples = rings.flat().map(([lon, lat]) => raw(lon, lat));
  const xs = samples.map((point) => point[0]);
  const ys = samples.map((point) => point[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const scale = Math.min((width - 2 * pad) / (maxX - minX), (height - 2 * pad) / (maxY - minY));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  return function project(lon, lat) {
    const [x, y] = raw(lon, lat);
    return {
      x: (x - cx) * scale + width / 2,
      y: -(y - cy) * scale + height / 2
    };
  };
}

function ringPath(ring, project) {
  return ring.map(([lon, lat], index) => {
    const point = project(lon, lat);
    return `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  }).join(" ") + " Z";
}

function starPath(outer, inner) {
  const points = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    points.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
  }
  return points.map((point, index) => `${index ? "L" : "M"}${point[0].toFixed(2)} ${point[1].toFixed(2)}`).join(" ") + " Z";
}

function markerGraphic(trip) {
  if (trip.type === "program") {
    return `<path class="star" d="${starPath(7.4, 3.15)}"/>`;
  }
  if (trip.type === "home") {
    const anchor = trip.presence === "anchor";
    return `
      <circle class="halo ${anchor ? "anchor" : ""}" r="${anchor ? 20 : 15}"/>
      <circle class="ring" r="${anchor ? 12 : 10}"/>
      <circle class="core" r="3.3"/>
    `;
  }
  if (trip.type === "office") {
    return `<circle class="office" r="6.6"/>`;
  }
  if (trip.type === "next") {
    return `<circle class="next-ring" r="8.5"/><circle class="next-core" r="3.1"/>`;
  }
  return `<circle class="dot" r="5.6"/><circle class="dot-core" r="2"/>`;
}

function layoutMarkers(items) {
  const used = new Set();
  items.forEach((item, index) => {
    if (used.has(index)) return;
    const group = [index];
    used.add(index);
    items.forEach((other, otherIndex) => {
      if (used.has(otherIndex)) return;
      const distance = Math.hypot(item.ox - other.ox, item.oy - other.oy);
      if (distance < 30) {
        used.add(otherIndex);
        group.push(otherIndex);
      }
    });
    group.sort((a, b) => items[a].trip.order - items[b].trip.order);
    if (group.length === 1) {
      items[index].x = items[index].ox;
      items[index].y = items[index].oy;
      return;
    }
    const cx = items[group[0]].ox;
    const cy = items[group[0]].oy;
    const gap = 46;
    const shiftX = cx > MAP_W * 0.78 ? -22 : 0;
    const top = cy - ((group.length - 1) * gap) / 2;
    group.forEach((itemIndex, stackIndex) => {
      items[itemIndex].x = cx + shiftX;
      items[itemIndex].y = Math.max(36, Math.min(MAP_H - 48, top + stackIndex * gap));
    });
  });
}

function labelOffset(item) {
  if (item.trip.type === "next") return { dx: 0, dy: 18, anchor: "middle" };
  if (item.trip.city === "Orlando") return { dx: 0, dy: -16, anchor: "middle" };
  if (item.x > MAP_W * 0.75) return { dx: 16, dy: 0, anchor: "start" };
  return { dx: -18, dy: 0, anchor: "end" };
}

function curvePath(a, b, kind) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  let mag = 16;
  let dir = 1;
  if (kind.includes("echo")) mag = Math.max(16, Math.min(34, len * 0.7));
  else if (kind === "link") mag = Math.min(10, len * 0.2);
  else {
    mag = Math.min(84, Math.max(26, len * 0.18));
    dir = a.y < b.y ? -1 : 1;
  }
  const mx = (a.x + b.x) / 2 + nx * mag * dir;
  const my = (a.y + b.y) / 2 + ny * mag * dir;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

function segmentKind(a, b, distance) {
  if (b.trip.type === "next") return "flight is-next";
  const sameCity = a.trip.city === b.trip.city && a.trip.state === b.trip.state;
  if (sameCity) return "echo";
  if (distance < 64) return "link";
  return "flight";
}

function renderWatermark() {
  const svg = document.getElementById("watermark");
  if (!svg || typeof LAND_RINGS === "undefined") return;
  const project = createProjector(LAND_RINGS, MAP_W, MAP_H, 16);
  const d = LAND_RINGS.map((ring) => ringPath(ring, project)).join(" ");
  svg.innerHTML = `<path d="${d}"/>`;
}

function computeStats() {
  const ey = shown.filter((trip) => trip.type !== "next");
  const cities = new Set(ey.map((trip) => `${trip.city}|${trip.state}`));
  const industries = new Set(
    ey
      .map((trip) => trip.industry)
      .filter((industry) => hasText(industry) && industry !== "Multiple" && !/summer program/i.test(industry))
  );
  return [
    { value: cities.size, label: "Cities", animate: true },
    { value: site.yearsLabel, label: "Years at EY", animate: false },
    { value: ey.length, label: "Chapters", animate: true },
    { value: industries.size, label: "Industries", animate: true }
  ];
}

function renderStats() {
  const root = document.getElementById("stats");
  root.innerHTML = computeStats().map((stat) => `
    <div class="stat">
      <span class="num" data-value="${escapeHtml(stat.value)}" data-animate="${stat.animate ? "1" : "0"}">${escapeHtml(stat.value)}</span>
      <span class="lbl">${escapeHtml(stat.label)}</span>
    </div>
  `).join("");
  if (!reduced) {
    root.querySelectorAll('[data-animate="1"]').forEach((node) => {
      node.textContent = "0";
    });
  }
}

function countStats() {
  if (reduced) return;
  document.querySelectorAll('#stats [data-animate="1"]').forEach((node) => {
    const target = Number(node.dataset.value);
    const start = performance.now();
    const duration = 620;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function renderFilters() {
  const root = document.getElementById("filters");
  const available = FILTERS.filter((item) => {
    if (item.id === "all") return true;
    return shown.some((trip) => (trip.tags || []).includes(item.id));
  });
  root.innerHTML = available.map((item) => `
    <button type="button" data-filter="${item.id}" aria-pressed="${item.id === "all" ? "true" : "false"}">${item.label}</button>
  `).join("");
  root.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });
  root.addEventListener("keydown", (event) => {
    const buttons = [...root.querySelectorAll("button")];
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = buttons[(index + 1) % buttons.length];
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = buttons[(index - 1 + buttons.length) % buttons.length];
    if (event.key === "Home") next = buttons[0];
    if (event.key === "End") next = buttons[buttons.length - 1];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  });
}

function renderTimeline() {
  const root = document.getElementById("itinerary");
  root.innerHTML = shown.map((trip, index) => {
    const blurb = trip.note || trip.context || "";
    const number = trip.type === "next" ? "→" : String(index + 1).padStart(2, "0");
    return `
      <li data-id="${trip.id}" data-accent="${accentOf(trip)}" class="${trip.type === "next" ? "is-next" : ""}">
        <button type="button" class="card" aria-pressed="false">
          <span class="card-top">
            <span class="kicker">${escapeHtml(trip.kicker || "")}</span>
            <span class="num">${number}</span>
          </span>
          <span class="city">${escapeHtml(trip.city)}, ${escapeHtml(trip.state)}</span>
          <span class="title">${escapeHtml(trip.title || "")}</span>
          ${hasText(trip.organization) ? `<span class="org">${escapeHtml(trip.organization)}</span>` : ""}
          ${hasText(trip.dateLabel) ? `<span class="when">${escapeHtml(trip.dateLabel)}</span>` : ""}
          ${hasText(blurb) ? `<span class="blurb">${escapeHtml(blurb)}</span>` : ""}
        </button>
      </li>
    `;
  }).join("");

  root.querySelectorAll(".card").forEach((button) => {
    const id = button.closest("li").dataset.id;
    button.addEventListener("mouseenter", () => {
      if (!finePointer) return;
      cancelHoverClear();
      setActive(id, "hover");
    });
    button.addEventListener("mouseleave", () => {
      if (finePointer) scheduleHoverClear();
    });
    button.addEventListener("focus", () => setActive(id, "hover"));
    button.addEventListener("click", () => {
      pinnedId = pinnedId === id ? null : id;
      setActive(pinnedId, "pin");
    });
  });
}

function renderMap() {
  const svg = document.getElementById("map");
  if (typeof LAND_RINGS === "undefined") {
    svg.innerHTML = "";
    return;
  }
  const project = createProjector(LAND_RINGS, MAP_W, MAP_H, 28);
  const land = LAND_RINGS.map((ring) => ringPath(ring, project)).join(" ");
  const items = shown.map((trip) => {
    const point = project(trip.lon, trip.lat);
    return { trip, ox: point.x, oy: point.y, x: point.x, y: point.y };
  });
  layoutMarkers(items);

  const segments = [];
  for (let index = 1; index < items.length; index += 1) {
    const from = items[index - 1];
    const to = items[index];
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    segments.push({
      from,
      to,
      kind: segmentKind(from, to, distance),
      extra: false
    });
  }
  items.forEach((item) => {
    if (!item.trip.echoes) return;
    const from = items.find((candidate) => candidate.trip.id === item.trip.echoes);
    if (!from) return;
    const already = segments.some((segment) => segment.from.trip.id === from.trip.id && segment.to.trip.id === item.trip.id);
    if (!already) segments.push({ from, to: item, kind: "echo", extra: true });
  });

  const routes = segments.map((segment) => `
    <path class="${segment.kind}" data-from="${segment.from.trip.id}" data-to="${segment.to.trip.id}" data-extra="${segment.extra ? "true" : "false"}" d="${curvePath(segment.from, segment.to, segment.kind)}"/>
  `).join("");

  const markers = items.map((item) => {
    const trip = item.trip;
    const label = labelOffset(item);
    const labelClass = trip.type === "next" ? "mlabel next-label" : "mlabel";
    const aria = `${trip.city}, ${trip.state}. ${trip.title}. ${trip.kicker}.`;
    return `
      <g class="marker ${trip.type === "next" ? "is-next" : ""}" data-id="${trip.id}" data-city="${escapeHtml(trip.city)}" data-state="${escapeHtml(trip.state)}" role="button" tabindex="0" aria-label="${escapeHtml(aria)}" transform="translate(${item.x.toFixed(1)} ${item.y.toFixed(1)})">
        <circle class="hit" r="16"/>
        <circle class="ping" r="9"/>
        ${markerGraphic(trip)}
        <text class="${labelClass}" x="${label.dx}" y="${label.dy}" text-anchor="${label.anchor}" dominant-baseline="central">${escapeHtml(trip.mapLabel || trip.city)}</text>
        <g class="tip">
          <rect x="-46" y="-30" width="92" height="18" rx="9"/>
          <text x="0" y="-17.5" text-anchor="middle">View stop →</text>
        </g>
      </g>
    `;
  }).join("");

  svg.innerHTML = `<g aria-hidden="true"><path class="land" d="${land}"/></g>${routes}${markers}`;

  svg.querySelectorAll(".marker").forEach((marker) => {
    const id = marker.dataset.id;
    marker.addEventListener("mouseenter", () => {
      if (!finePointer) return;
      cancelHoverClear();
      setActive(id, "hover");
    });
    marker.addEventListener("mouseleave", () => {
      if (finePointer) scheduleHoverClear();
    });
    marker.addEventListener("focus", () => setActive(id, "hover"));
    marker.addEventListener("click", () => {
      pinnedId = pinnedId === id ? null : id;
      setActive(pinnedId, "pin");
    });
    marker.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      pinnedId = pinnedId === id ? null : id;
      setActive(pinnedId, "pin");
    });
  });

  if (played || reduced) revealMapFinal();
  applyVisibility();
}

function mapPaths() {
  return [...document.querySelectorAll("#map .flight, #map .link, #map .echo")];
}

function settlePath(path) {
  path.style.transition = "none";
  path.style.strokeDasharray = path.classList.contains("flight") ? "1.5 7" : "none";
  path.style.strokeDashoffset = "0";
}

function revealMapFinal() {
  const map = document.getElementById("map");
  map.classList.add("is-drawn");
  map.classList.remove("is-playing");
  map.querySelectorAll(".marker").forEach((marker) => marker.classList.add("is-lit"));
  mapPaths().forEach(settlePath);
  document.body.classList.add("map-ready");
}

function prepPath(path) {
  const length = path.getTotalLength();
  path.dataset.len = String(length);
  path.style.transition = "none";
  path.style.strokeDasharray = `${length} ${length}`;
  path.style.strokeDashoffset = String(length);
}

function drawPath(path) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      path.removeEventListener("transitionend", onEnd);
      settlePath(path);
      resolve();
    };
    const onEnd = (event) => {
      if (event.propertyName === "stroke-dashoffset") finish();
    };
    const length = Number(path.dataset.len) || path.getTotalLength();
    if (!length) {
      finish();
      return;
    }
    path.addEventListener("transitionend", onEnd);
    path.style.transition = "stroke-dashoffset 420ms cubic-bezier(.45,0,.2,1)";
    path.getBoundingClientRect();
    path.style.strokeDashoffset = "0";
    window.setTimeout(finish, 500);
  });
}

function lightMarker(marker) {
  if (!marker) return;
  marker.classList.add("is-lit");
  if (reduced) return;
  const ping = marker.querySelector(".ping");
  if (!ping || !ping.animate) return;
  ping.animate(
    [
      { opacity: 0.55, transform: "scale(0.7)" },
      { opacity: 0, transform: "scale(2.15)" }
    ],
    { duration: 700, easing: "ease-out" }
  );
}

async function playRoute() {
  if (played) return;
  played = true;
  const map = document.getElementById("map");
  const markers = [...map.querySelectorAll(".marker")];
  const segments = mapPaths().filter((path) => path.dataset.extra !== "true");
  const extras = mapPaths().filter((path) => path.dataset.extra === "true");
  [...segments, ...extras].forEach(prepPath);
  map.classList.add("is-playing");
  await wait(260);
  lightMarker(markers[0]);
  for (let index = 0; index < segments.length; index += 1) {
    await drawPath(segments[index]);
    lightMarker(markers[index + 1]);
  }
  for (const extra of extras) await drawPath(extra);
  map.classList.remove("is-playing");
  map.classList.add("is-drawn");
  document.body.classList.add("map-ready");
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function renderDetail(trip) {
  const detail = document.getElementById("detail");
  const nextId = trip ? trip.id : null;
  if (nextId === renderedDetailId) return;
  renderedDetailId = nextId;
  document.getElementById("coords").textContent = trip ? formatCoords(trip.lat, trip.lon) : "Continental U.S.";

  if (!trip) {
    detail.className = "detail is-empty";
    detail.innerHTML = `
      <p class="detail-kicker">Map</p>
      <h3>Pick a city</h3>
      <p class="detail-context">Or follow the itinerary from the first Chicago to the last.</p>
    `;
    return;
  }

  const rows = [];
  const add = (label, value) => {
    if (!hasText(value)) return;
    if (label === "Industry" && /summer program/i.test(value)) return;
    rows.push(`<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`);
  };
  add("When", trip.dateLabel);
  if (!redundant(trip.era, trip.title) && trip.era !== trip.kicker) add("Era", trip.era);
  if (!redundant(trip.program, trip.title)) add("Program", trip.program);
  if (!redundant(trip.engagement, trip.title)) add("Engagement", trip.engagement);
  if (!redundant(trip.client, trip.title)) add("Client", trip.client);
  if (hasText(trip.organization)) add("With", trip.organization);
  add("Industry", trip.industry);
  const roleEchoesEra = trip.role === "Undergraduate" && /undergrad/i.test(trip.era || "");
  if (!roleEchoesEra && !redundant(trip.role, trip.title)) add("Role", trip.role);

  const siblings = shown.filter((item) => item.id !== trip.id && item.city === trip.city && item.state === trip.state);
  const quote = hasText(trip.note) ? `<blockquote>“${escapeHtml(trip.note)}”</blockquote>` : "";
  const context = hasText(trip.context) ? `<p class="detail-context">${escapeHtml(trip.context)}</p>` : "";
  const scope = trip.highlights && trip.highlights.length
    ? `<p class="scope">${trip.highlights.map(escapeHtml).join(" · ")}</p>`
    : "";
  const also = siblings.length
    ? `<div class="also"><p>Also in ${escapeHtml(trip.city)}</p>${siblings.map((item) => `<button type="button" data-goto="${item.id}">${escapeHtml(item.title)}</button>`).join("")}</div>`
    : "";

  detail.className = `detail ${trip.type === "next" ? "is-next" : ""}`;
  detail.innerHTML = `
    <div class="stamp ${trip.type === "next" ? "is-next" : ""}" aria-hidden="true">
      <span>${escapeHtml(trip.abbr || "")}</span>
      <span>${escapeHtml(trip.stamp || "")}</span>
    </div>
    <p class="detail-kicker">${escapeHtml(trip.kicker || "")}</p>
    <h3>${escapeHtml(trip.city)}<span>, ${escapeHtml(trip.state)}</span></h3>
    <p class="detail-title">${escapeHtml(trip.title || "")}</p>
    ${quote}
    ${context}
    ${rows.length ? `<dl>${rows.join("")}</dl>` : ""}
    ${scope}
    ${also}
  `;
  const stamp = detail.querySelector(".stamp");
  if (stamp && !reduced) {
    requestAnimationFrame(() => stamp.classList.add("is-in"));
  }
}

function applyVisibility() {
  const frame = document.querySelector(".map-frame");
  document.querySelectorAll("#map .marker").forEach((marker) => {
    const trip = byId[marker.dataset.id];
    marker.classList.toggle("is-dim", !matches(trip));
    if (!matches(trip)) marker.setAttribute("tabindex", "-1");
    else marker.setAttribute("tabindex", "0");
  });
  mapPaths().forEach((path) => {
    const from = byId[path.dataset.from];
    const to = byId[path.dataset.to];
    path.classList.toggle("is-dim", !(from && to && matches(from) && matches(to)));
  });
  document.querySelectorAll(".itinerary li").forEach((item) => {
    const trip = byId[item.dataset.id];
    const dim = !matches(trip);
    item.classList.toggle("is-dim", dim);
    item.setAttribute("aria-hidden", dim ? "true" : "false");
    const button = item.querySelector(".card");
    if (dim) button.setAttribute("tabindex", "-1");
    else button.removeAttribute("tabindex");
  });
  frame.classList.toggle("has-selection", Boolean(activeId));
  document.querySelectorAll("#map .marker").forEach((marker) => {
    const trip = byId[marker.dataset.id];
    const related = activeId && trip.city === byId[activeId].city && trip.state === byId[activeId].state && trip.id !== activeId;
    marker.classList.toggle("is-active", marker.dataset.id === activeId);
    marker.classList.toggle("is-related", Boolean(related));
  });
  mapPaths().forEach((path) => {
    const hot = activeId && (path.dataset.from === activeId || path.dataset.to === activeId);
    path.classList.toggle("is-hot", Boolean(hot));
  });
  document.querySelectorAll(".itinerary .card").forEach((button) => {
    const on = button.closest("li").dataset.id === activeId;
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function cancelHoverClear() {
  window.clearTimeout(hoverTimer);
}

function scheduleHoverClear() {
  window.clearTimeout(hoverTimer);
  hoverTimer = window.setTimeout(() => setActive(pinnedId, "hover"), 160);
}

function setActive(id, source) {
  if (id && byId[id] && !matches(byId[id])) return;
  activeId = id;
  const trip = id ? byId[id] : null;
  renderDetail(trip);
  applyVisibility();
  if ((source === "pin" || source === "timeline") && id && trip) {
    document.getElementById("live").textContent = `${trip.city}, ${trip.state}. ${trip.title}.`;
  }
}

function setFilter(id) {
  filterId = id;
  document.querySelectorAll("#filters button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === id ? "true" : "false");
  });
  if (activeId && !matches(byId[activeId])) {
    pinnedId = null;
    activeId = null;
    renderedDetailId = Symbol("reset");
  }
  applyVisibility();
  renderDetail(activeId ? byId[activeId] : null);
  const label = FILTERS.find((item) => item.id === id)?.label || "All";
  const count = shown.filter(matches).length;
  document.getElementById("live").textContent = `${label}. ${count} ${count === 1 ? "chapter" : "chapters"} on the map.`;
}

function openJourney() {
  if (opened) return;
  opened = true;
  document.body.classList.add("is-open");
  const journey = document.getElementById("journey");
  const ticket = document.getElementById("ticket");
  journey.inert = false;
  journey.removeAttribute("aria-hidden");
  ticket.setAttribute("aria-hidden", "true");
  ticket.inert = true;
  const skip = document.querySelector(".skip");
  if (skip) skip.setAttribute("href", "#journey-title");
  countStats();
  window.setTimeout(() => {
    ticket.hidden = true;
    if (reduced) revealMapFinal();
    else playRoute();
    document.getElementById("journey-title").focus({ preventScroll: true });
  }, reduced ? 0 : 880);
}

function bindPass() {
  const pass = document.getElementById("pass");
  document.getElementById("start").addEventListener("click", (event) => {
    event.stopPropagation();
    openJourney();
  });
  pass.addEventListener("click", () => openJourney());
  pass.addEventListener("pointermove", (event) => {
    if (reduced) return;
    const rect = pass.getBoundingClientRect();
    pass.style.setProperty("--lx", `${event.clientX - rect.left}px`);
    pass.style.setProperty("--ly", `${event.clientY - rect.top}px`);
  });
}

function bindDetail() {
  const detail = document.getElementById("detail");
  detail.addEventListener("mouseenter", cancelHoverClear);
  detail.addEventListener("mouseleave", () => {
    if (finePointer) scheduleHoverClear();
  });
  detail.addEventListener("click", (event) => {
    const button = event.target.closest("[data-goto]");
    if (!button) return;
    const id = button.dataset.goto;
    if (byId[id] && !matches(byId[id])) setFilter("all");
    pinnedId = id;
    renderedDetailId = Symbol("goto");
    setActive(pinnedId, "pin");
  });
}

let resizeTimer = 0;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    renderedDetailId = Symbol("resize");
    renderMap();
    renderDetail(activeId ? byId[activeId] : null);
  }, 160);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && opened) {
    pinnedId = null;
    renderedDetailId = Symbol("clear");
    setActive(null, "pin");
  }
});

renderWatermark();
renderStats();
renderFilters();
renderTimeline();
renderMap();
renderDetail(null);
bindPass();
bindDetail();
