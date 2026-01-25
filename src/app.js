const express = require("express");
const morgan = require("morgan");
const helemt = require("helmet");
const cors = require("cors");
const path = require("path");
const prouductRoutes = require("./routes/prouducts.routes");

const healthRoutes = require("./routes/health.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(helemt());
app.use(cors());

app.use("/api", healthRoutes);
app.use("/api/products", prouductRoutes);

app.use(notFound);
app.use(errorHandler);
module.exports = app;
