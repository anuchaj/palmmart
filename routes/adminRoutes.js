const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const orderController = require("../controllers/orderController");
const requireAuth = require("../middleware/authMiddleware");

router.get("/login", adminController.getLogin);
router.post("/login", adminController.login);
router.get("/logout", adminController.logout);

router.use(requireAuth);

router.get("/products", adminController.getProducts);
router.get("/products/new", adminController.getAddProduct);
router.post("/products", adminController.createProduct);
router.get("/products/:id/edit", adminController.getEditProduct);
router.post("/products/:id/edit", adminController.updateProduct);
router.post("/products/:id/delete", adminController.deleteProduct);
router.get("/orders", orderController.getOrders);

module.exports = router;
