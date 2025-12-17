const redisClient = require("../config/redis");
const User = require("../models/User");
const validateUser = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, resp) =>{
    try{
        console.log("Hii");
        validateUser(req.body);
        const {name, email, password} = req.body;
        req.body.password = await bcrypt.hash(password, 10);
        console.log("Hii2");
        //req.body.role = 'user';
        const user = await User.create(req.body);
        console.log("Hello");
        const token = jwt.sign({_id:user._id, email:email, role:user.role}, process.env.JWT_KEY, {expiresIn:60*60});
        resp.cookie('token', token, {maxAge: 60*60*1000});
        resp.status(201).send("User registered successfully")
    }
    catch(err) {
        resp.status(400).send("Error : "+err);
    }
}
const login = async (req, resp) => {
    try {
        const {email, password} = req.body;
        if(!email) 
            throw new Error("Invalid Credentials");
        if(!password) 
            throw new Error("Invalid Credentials");
 
        const user = await User.findOne({email});
        const match = bcrypt.compare(user.password, password);
        if(!match) {
            throw new Error("invalid credentials")
        }
        const token = jwt.sign({_id:user._id, email:email, role:user.role}, process.env.JWT_KEY, {expiresIn:60*60});
        resp.cookie('token', token, {maxAge: 60*60*1000});
        resp.status(200).send("Logged in successfull")

    }
    catch(err) {
        resp.status(401).send("Error : "+err);
    }
}
const logout = async(req, resp)=>{
    try {
        const {token} = req.cookies;
        const payload = jwt.decode(token);
        await redisClient.set(`token:${token}`, 'blocked');
        await redisClient.expireAt(`token:${token}`, payload.exp);
        resp.cookie("token", null,{expires: new Date(Date.now())});
        // resp.clearCookie('token');
        resp.send("logged out successfully");
    }
    catch(err) {
        resp.status(503).send("Error : "+err);
    }
}

module.exports = {register, login, logout};