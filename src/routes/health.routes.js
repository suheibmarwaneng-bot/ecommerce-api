const express = require("express");
const router = express.Router();
const healthcontroller = require("../controllers/health.controllers");
router.get("/health", healthcontroller.health);
router.get("/db-check", healthcontroller.dbcheck);
module.exports = router;
