const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    title :{ type :String, required : true},
    Content :{ type : String, required : true },
    CreatedAt: {
        type: Date,
        default: Date.now
        
}
})
const Post = mongoose.model( "Post", PostSchema)
module.exports = Post;