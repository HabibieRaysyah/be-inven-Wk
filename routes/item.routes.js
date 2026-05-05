const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload");
const itemController = require("../controllers/item.controller");

// route.httpMethod('/path', midleware, controller)
// prefix route didefinisikan di app.js jadi kalau path '/' sama dengan '/items'
// single(image) : ambil 1 file yg diupload di inputan image
router.post("/", upload.single("image"), itemController.createItem);
router.get("/", itemController.getItem);
router.delete("/:id", itemController.destory);
router.get("/:id", itemController.showItem);
router.put("/:id", upload.single('image'),itemController.updateItem);

module.exports = router;
