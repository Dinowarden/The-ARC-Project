// Highlight active navigation link
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Login form handler (Demo / Stakeholder Portal)
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "dashboard.html";
    });
  }

  // Dashboard simulation handler
  const stormToggle = document.getElementById("stormToggle");
  if (stormToggle) {
    let stormActive = false;
    loadDashboard(stormActive);

    stormToggle.addEventListener("click", () => {
      stormActive = !stormActive;
      stormToggle.textContent = stormActive
        ? "Reset to Normal Conditions"
        : "Simulate Heavy Storm";
      stormToggle.classList.toggle("btn-danger", !stormActive);
      stormToggle.classList.toggle("btn-outline", stormActive);

      loadDashboard(stormActive);
    });
  }
});


let dashboardRequest = 0;

function setBannerVisible(visible) {
  const banner = document.getElementById("alertBanner");
  if (banner) {
    banner.classList.toggle("visible", visible);
  }
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

async function loadDashboard(stormActive) {
  const requestId = ++dashboardRequest;
  const scenario = stormActive ? "storm" : "normal";

  try {
    const [nodesPayload, alertsPayload, statusPayload] = await Promise.all([
      fetchJson(`/api/nodes?scenario=${scenario}`),
      fetchJson(`/api/alerts?scenario=${scenario}`),
      fetchJson(`/api/status?scenario=${scenario}`),
    ]);
    if (requestId !== dashboardRequest) return;
    renderDashboard(nodesPayload.nodes, alertsPayload, statusPayload);
  } catch (error) {
    if (requestId !== dashboardRequest) return;
    // Keep the demo working if the API is unavailable.
    setBannerVisible(stormActive);
    renderNodes(stormActive);
  }
}

function renderDashboard(nodes, alerts, status) {
  const tbody = document.getElementById("nodesTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  nodes.forEach((node) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${node.id}</strong></td>
      <td>${node.location}</td>
      <td>${node.water} cm</td>
      <td>${node.rain} mm/hr</td>
      <td>${node.soil}%</td>
      <td>${node.battery}%</td>
      <td>${node.siren}</td>
      <td>${node.agent}</td>
      <td><span class="status-pill ${node.statusClass}">${node.status}</span></td>
    `;
    tbody.appendChild(row);
  });

  const activeAlertsEl = document.getElementById("activeAlertsCount");
  if (activeAlertsEl) {
    activeAlertsEl.textContent = alerts.label;
  }

  const networkStateEl = document.getElementById("networkState");
  if (networkStateEl) {
    networkStateEl.textContent = status.networkState;
    networkStateEl.style.color = status.networkColor;
  }

  setBannerVisible(Boolean(alerts.bannerVisible));
}

const calabarNodes = [
  { id: "ARC-01", location: "Etim Edem Park", agent: "Grace E.", baseWater: 42, baseRain: 4, baseSoil: 58, battery: 96 },
  { id: "ARC-02", location: "Ika Ika Oqua Creek", agent: "Samuel O.", baseWater: 51, baseRain: 6, baseSoil: 64, battery: 92 },
  { id: "ARC-03", location: "Ikot Ishie Drainage", agent: "Emeka A.", baseWater: 38, baseRain: 3, baseSoil: 52, battery: 98 },
  { id: "ARC-04", location: "Mbukpa Hillside", agent: "Bassey K.", baseWater: 29, baseRain: 5, baseSoil: 61, battery: 89 },
  { id: "ARC-05", location: "Marina Axis Outlet", agent: "Chika N.", baseWater: 46, baseRain: 4, baseSoil: 55, battery: 94 },
];

function renderNodes(stormActive) {
  const tbody = document.getElementById("nodesTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  let criticalCount = 0;

  calabarNodes.forEach((node, idx) => {
    const water = stormActive ? node.baseWater + 85 + idx * 8 : node.baseWater;
    const rain = stormActive ? node.baseRain + 48 + idx * 3 : node.baseRain;
    const soil = stormActive ? Math.min(99, node.baseSoil + 32) : node.baseSoil;

    let statusLabel = "Normal";
    let statusClass = "status-normal";
    let siren = "Standby";

    if (stormActive) {
      if (water > 130 || soil > 90) {
        statusLabel = "Critical Flood Risk";
        statusClass = "status-critical";
        siren = "ACTIVE";
        criticalCount++;
      } else {
        statusLabel = "Warning";
        statusClass = "status-warning";
        siren = "Ready";
      }
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${node.id}</strong></td>
      <td>${node.location}</td>
      <td>${water} cm</td>
      <td>${rain} mm/hr</td>
      <td>${soil}%</td>
      <td>${node.battery}%</td>
      <td>${siren}</td>
      <td>${node.agent}</td>
      <td><span class="status-pill ${statusClass}">${statusLabel}</span></td>
    `;
    tbody.appendChild(row);
  });

  const activeAlertsEl = document.getElementById("activeAlertsCount");
  if (activeAlertsEl) {
    activeAlertsEl.textContent = stormActive ? `${criticalCount} Active` : "0 Active";
  }

  const networkStateEl = document.getElementById("networkState");
  if (networkStateEl) {
    networkStateEl.textContent = stormActive ? "STORM ALERT" : "Online (LoRa Mesh)";
    networkStateEl.style.color = stormActive ? "var(--danger)" : "var(--accent)";
  }
}
// Mobile menu (hamburger) for small screens
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("primary-nav");
  if (!navbar || !toggle || !menu) return;

  const mobileQuery = window.matchMedia("(max-width: 820px)");

  function setMenuOpen(open) {
    navbar.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function isMenuOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(!isMenuOpen());
  });

  // Close when a menu link is chosen
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenuOpen(false);
  });

  // Close on Escape and return focus to the button
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  // Close when clicking or tapping outside the header
  document.addEventListener("click", (e) => {
    if (isMenuOpen() && !navbar.contains(e.target)) setMenuOpen(false);
  });

  // Reset when the window grows back to desktop size
  const onBreakpointChange = (e) => {
    if (!e.matches) setMenuOpen(false);
  };
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", onBreakpointChange);
  } else if (mobileQuery.addListener) {
    mobileQuery.addListener(onBreakpointChange);
  }
});
