const express = require("express");
const generateResponse = require("../controllers/GenAiController");

const router = express.Router();

router.post("/test-ai", generateResponse);

module.exports = router;
