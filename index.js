import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';
import authRouter from './routes/auth.route.js'

const app=express()

app.use(bodyParser.json());
app.use(cookieParser());

app.get('/',(req,res)=>{
    res.send("Hello World")
})

app.use(cors())


app.use('/api/auth',authRouter)

app.listen(4000,()=>{
    console.log("Your server is running on port 4000")
})