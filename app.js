const express = require("express");
const app = express();

const termekRoutes = require("./routes/termekRoutes");

app.use(express.json());
app.use("/api/termekek", termekRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});

