const express = require("express");
const router = express.Router();
const prouductRoutes = require("../controllers/products.controllers");
//For Public Users :
//List:
router.get("/", prouductRoutes.publicListProuduc);
//Get By Id
router.get("/:id", prouductRoutes.publicGetprouductById);
module.exports = router;
