const express = require("express");
const processPayment = require("../controller/productController");

const router = express.Router();

router.route("/payment/process").post(processPayment);
router.route("/getkey").get()

module.exports = router;
