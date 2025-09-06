const express = require("express");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

// middleware for foodPartner
const { authFoodPartner, authUser } = require("../middlewares/auth.middlewares");

// food controller
const { createFood, getFoodItems } = require("../controllers/food.controller");

// express se router nikal lenge
const router = express.Router();

// food related route
router.post("/", authFoodPartner, upload.single("video"), createFood);

router.get('/',authUser,getFoodItems)

module.exports = router;
