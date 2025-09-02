import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import chatbotRoutes from './routes/chatbot.routes.js'

const app = express()
dotenv.config()

const port = process.env.PORT || 3000

// middleware
app.use(express.json())
app.use(cors())

// Database connection code
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to Mongodb")
}).catch((error)=> {
    console.log("error contend to mongodb", error)
})

// Defing Routes
app.use("/bot/v1", chatbotRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})