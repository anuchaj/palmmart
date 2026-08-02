const express = require("express");

const router = express.Router();

const adminController = require("../controllers/adminController");

router.get("/login", adminController.getLogin);

module.exports = router;
