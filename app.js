import express from 'express';
import mongoose  from 'mongoose';
import cors from 'cors'
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import morgan from 'morgan'
import helmet from 'helmet'
dotenv.config()

import authRoutes from "./routes/authRoutes.js";
import photoRoutes from "./routes/photoRoutes.js";


const app = express();
app.use(cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan('dev'))
app.use(helmet({
    crossOriginResourcePolicy : false
}))


const port = process.env.PORT || 4000

app.get("/",(req,res)=>{
    res.send('Hello World whts up')
});

app.use("/api", authRoutes);

app.use("/api", photoRoutes);
app.use("/uploads", express.static("uploads"));

console.log("APP RUNNING UPDATED CODE");


// connection with wongoose
await mongoose.connect(process.env.MONGODB_URI)
.then(()=> {
    console.log("connected to the mongoose database");

})
.catch (()=> {
    console.log("connection error")
});

app.listen(port,() => {
    console.log(`server is running in port ${port}`)
})


