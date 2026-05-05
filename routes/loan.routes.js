const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload");
const loanController = require("../controllers/loan.controller");
const { route } = require("./item.routes");

// karena postt dan put/path suda h terikat dengan middleware upload. jadi tidak ada gambar upload di post, tetapi ditambahkan tapi kosong : none()
router.post("/", upload.none(), loanController.createLoan);


module.exports = router;