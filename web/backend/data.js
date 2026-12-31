// Demo node data and the storm/status rules, copied from web/frontend/app.js.

const calabarNodes = [
  { id: "ARC-01", location: "Etim Edem Park", agent: "Grace E.", baseWater: 42, baseRain: 4, baseSoil: 58, battery: 96 },
  { id: "ARC-02", location: "Ika Ika Oqua Creek", agent: "Samuel O.", baseWater: 51, baseRain: 6, baseSoil: 64, battery: 92 },
  { id: "ARC-03", location: "Ikot Ishie Drainage", agent: "Emeka A.", baseWater: 38, baseRain: 3, baseSoil: 52, battery: 98 },
  { id: "ARC-04", location: "Mbukpa Hillside", agent: "Bassey K.", baseWater: 29, baseRain: 5, baseSoil: 61, battery: 89 },
  { id: "ARC-05", location: "Marina Axis Outlet", agent: "Chika N.", baseWater: 46, baseRain: 4, baseSoil: 55, battery: 94 },
];

const SCENARIOS = ["normal", "storm"];

function normalizeScenario(value) {
  if (value === undefined || value === "") return "normal";
  return SCENARIOS.includes(value) ? value : null;
}

function computeNodes(scenario) {
  const stormActive = scenario === "storm";
  let criticalCount = 0;

  const nodes = calabarNodes.map((node, idx) => {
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

    return {
      id: node.id,
      location: node.location,
      agent: node.agent,
      water,
      rain,
      soil,
      battery: node.battery,
      siren,
      status: statusLabel,
      statusClass,
    };
  });

  return { stormActive, nodes, criticalCount };
}

function getNodes(scenario) {
  const { nodes } = computeNodes(scenario);
  return { scenario, nodes };
}

function getAlerts(scenario) {
  const { stormActive, criticalCount } = computeNodes(scenario);
  return {
    scenario,
    activeAlerts: stormActive ? criticalCount : 0,
    label: stormActive ? `${criticalCount} Active` : "0 Active",
    bannerVisible: stormActive,
  };
}

function getStatus(scenario) {
  const stormActive = scenario === "storm";
  return {
    scenario,
    activeNodes: calabarNodes.length,
    totalNodes: calabarNodes.length,
    networkState: stormActive ? "STORM ALERT" : "Online (LoRa Mesh)",
    networkColor: stormActive ? "var(--danger)" : "var(--accent)",
  };
}

module.exports = { normalizeScenario, getNodes, getAlerts, getStatus };
