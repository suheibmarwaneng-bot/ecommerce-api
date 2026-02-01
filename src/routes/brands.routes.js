const express = require("express");
const router = express.Router();
const brandControllers = require("../controllers/brands.controllers");
//For Admin
router.get("/", brandControllers.listBrands);
router.post("/", brandControllers.creatBrand);
router.put("/:id", brandControllers.updateBrand);
router.delete("/:id", brandControllers.deleteBrand);
module.exports = router;
