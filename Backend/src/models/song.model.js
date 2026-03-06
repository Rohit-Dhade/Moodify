const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    url:{
        type: String,
        required: true
    },
    posterUrl:{
        type: String,
        required: true
    },
    mood:{
        type:String,
        required:true,
        enum:["happy" , "sad" , "surprised"]
    }
});

const SongModel = mongoose.model('SongModel', songSchema);

module.exports = SongModel;