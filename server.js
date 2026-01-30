require('dotenv').config()

const express = require('express')
const postrouter= require('./routers/postRouters')
const connectDB = require('./mongoDB/DBconnections')



connectDB()
const port = process.env.PORT || 3002

const server = express()


server.use(express.json())
server.use(express.urlencoded({extended: true}))
server.use(`/api`, postrouter)
server.listen(port, () => {
    console.log (`server listening on port ${port}`)

})