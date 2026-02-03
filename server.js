const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// serve public folder
app.use(express.static(path.join(__dirname, "public")));

// default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`SERVER STARTED ON http://localhost:${PORT}`);
});

