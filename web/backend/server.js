const path = require("path");
const express = require("express");
const { normalizeScenario, getNodes, getAlerts, getStatus } = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;
const frontendDir = path.join(__dirname, "..", "frontend");

function scenarioOrError(req, res) {
  const scenario = normalizeScenario(req.query.scenario);
  if (scenario === null) {
    res.status(400).json({ error: "scenario must be \"normal\" or \"storm\"" });
    return null;
  }
  return scenario;
}

app.get("/api/nodes", (req, res) => {
  const scenario = scenarioOrError(req, res);
  if (scenario) res.json(getNodes(scenario));
});

app.get("/api/alerts", (req, res) => {
  const scenario = scenarioOrError(req, res);
  if (scenario) res.json(getAlerts(scenario));
});

app.get("/api/status", (req, res) => {
  const scenario = scenarioOrError(req, res);
  if (scenario) res.json(getStatus(scenario));
});

// Serve the existing frontend pages (index.html is served at "/").
app.use(express.static(frontendDir));

app.listen(PORT, () => {
  console.log(`The ARC Project is running at http://localhost:${PORT}`);
});
