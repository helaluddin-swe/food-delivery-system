

import express from "express"
import dotenv from "dotenv"
const app=express()

// configuraion 
dotenv.config()

// middleware 
app.use(express())

// api endpoint
app.use("/",(req,res)=>res.send("api is working"))

const PORT=process.env.PORT || 5001
app.listen(PORT,()=>console.log(`server run http://localhost:${PORT}`))