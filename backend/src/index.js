const express = require("express");
const app = express();
const userAuthRouter = require("./routes/userAuth")
const courseRouter = require("./routes/courseCreateor")
const redisClient = require("./config/redis")
const cookieParser = require("cookie-parser");

const main = require("./config/db");
require('dotenv').config();

app.use(express.json());
app.use(cookieParser());
app.use('/user', userAuthRouter);
app.use('/course', courseRouter);

const InitiliztionConnection = async ()=>{
    try {
        await Promise.all([main(), redisClient.connect()]);
        console.log("db connected");
        app.listen(process.env.PORT, ()=>{
            console.log("server listening at port number "+ process.env.PORT);
        })
    }
    catch(err) {
        console.log("Error", err);
    }
}

InitiliztionConnection();