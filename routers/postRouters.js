const express = require('express')
const { createPost,getAllPosts,getPostsById,updatePost,deletePost }= require('../controllers/postControllers')
const postRouters = express.Router()


postRouters
.post('/post', createPost)

 .get('/allPosts', getAllPosts)

.get('/posts/:id', getPostsById)


.put('/posts/:id', updatePost)


.delete('/posts/:id', deletePost)

module.exports= postRouters;

