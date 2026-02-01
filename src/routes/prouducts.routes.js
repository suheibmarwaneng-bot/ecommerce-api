const express = require("express");
const router = express.Router();
const prouductController = require("../controllers/products.controllers");
//For Admin
//List
router.get("/", prouductController.listProuducts);
// Get By Id
router.get("/:id", prouductController.getProuductbyId);
//Creat Prouduct
router.post("/", prouductController.creatProuduct);
//Update Proudut
router.put("/:id", prouductController.updateProuduct);
//Delete Proudut
router.delete("/:id", prouductController.deleteProuduct);

module.exports = router;
