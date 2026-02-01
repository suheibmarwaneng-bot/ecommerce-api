const express = require("express");
const morgan = require("morgan");
const helemt = require("helmet");
const cors = require("cors");
const path = require("path");
const prouductRoutes = require("./routes/prouducts.routes");
const publicProudctRoutes = require("./routes/public.products.routes");
const brandRoutes = require("./routes/brands.routes");
const publicBrandRoutes = require("./routes/public.brands");

const healthRoutes = require("./routes/health.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const app = express();

app.use(express.json({ limit: "6mb" }));
app.use(morgan("dev"));
app.use(helemt());
app.use(cors());

app.use("/api", healthRoutes);
//Public (Products):
app.use("/api/public/products", publicProudctRoutes);
//Admin(Products):
app.use("/api/products", prouductRoutes);
// Admin (Brands):
app.use("/api/brands", brandRoutes);

// Public (Brands):
app.use("/api/public/brands", publicBrandRoutes);

app.use(notFound);
app.use(errorHandler);
module.exports = app;
