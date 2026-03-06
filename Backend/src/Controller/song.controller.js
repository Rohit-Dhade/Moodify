const songModel = require("../models/song.model");
const id3 = require("node-id3");
const storageService = require("../services/storage.service");

async function addSong(req, res) {
  const { mood } = req.body;

  const songBuffer = req.file.buffer;
  const tags = id3.read(songBuffer);

  const [songfile, posterfile] = await Promise.all([
    storageService.uploadfile({
      buffer: songBuffer,
      folder: "/moodify/songs",
      filename: tags.title + ".mp3",
    }),

    storageService.uploadfile({
      buffer: tags.image.imageBuffer,
      folder: "/moodify/posters",
      filename: tags.title + ".jpeg",
    }),
  ]);

  const song = await songModel.create({
    title: tags.title,
    url: songfile.url,
    posterUrl: posterfile.url,
    mood,
  });

  res.status(201).json({
    message: "Resource Created",
    song,
  });
}

async function uploadSong(req ,res){
  const {mood} = req.query

  const song = await songModel.findOne({
    mood
  })

  res.status(200).json({
    message : "song fetched successfully",
    song
  })
}

module.exports = { addSong , uploadSong };
