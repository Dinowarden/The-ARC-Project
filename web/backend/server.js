const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const frontendDir = path.join(__dirname, "..", "frontend");

// Serve the existing frontend pages (index.html is served at "/").
app.use(express.static(frontendDir));

app.listen(PORT, () => {
  console.log(`The ARC Project is running at http://localhost:${PORT}`);
});
