const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const songController = require('../Controller/song.controller');

router.post("/upload-song", upload.single("song"), songController.addSong);

router.get('/get-song' , songController.uploadSong)

module.exports = router;
