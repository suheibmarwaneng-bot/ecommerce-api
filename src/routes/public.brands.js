const express = require("express");
const router = express.Router();
const publicBrandControllers = require("../controllers/brands.controllers");
//For Public
router.get("/", publicBrandControllers.publicListBrands);
module.exports = router;
