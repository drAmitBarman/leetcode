const User= require("../models/user")
const validate=require("../utils/validator");
const bcrypt =require("bcrypt");
const jwt= require('jsonwebtoken');
const userMiddleware=require('../middleware/userMiddleware');
const redisClient = require("../config/redis");

const register= async(req,res) =>{
    
    try {

        //validate the data
        User.validate(req.body);


        const{firstName,emailId,password} = req.body;

       
       req.body.password =await  bcrypt.hash(password,10);
       req.body.role ='user';
      
        const user= await User.create(req.body);
        const token=  jwt.sign({_id:user._id, emailId:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:60*60});
      res.cookie('token',token,{maxAge:60*60*1000});
      res.status(201).send("User register successfully");

    } catch (error) {
        res.status(400).send("Error: "+error);
    }
}

const login =async(req,res)=>{
    try {
        
        const {emailId,password}=req.body;

        if(!emailId)
            throw new Error("Invalid credential");
        if(!password)
            throw new Error("Invalid Credential");

        const user=await User.findOne({emailId});

        const match=bcrypt.compare(password,user.password);
        
        if(!match)
            throw new Error("Invalid credential");
    const token=  jwt.sign({_id:user._id, emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn:60*60});
      res.cookie('token',token,{maxAge:60*60*1000});
      res.status(200).send("Login  successfully");

    } catch (error) {
        res.status(401).send("error :"+error);
        
    }
}

//logout
const logout = async(req,res)=>{
    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
    //    Token add kar dung Redis ke blockList
    //    Cookies ko clear kar dena.....

    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send("Logged Out Succesfully");

    } catch (error) {
        res.status(503).send('Error :'+error);
    }
}

const adminRegister= async(req,res)=>{
    try{
      //validate the data
        User.validate(req.body);


        const{firstName,emailId,password} = req.body;

       
       req.body.password =await  bcrypt.hash(password,10);
       req.body.role ='admin';
      
        const user= await User.create(req.body);
        const token=  jwt.sign({_id:user._id, emailId:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:60*60});
      res.cookie('token',token,{maxAge:60*60*1000});
      res.status(201).send("User register successfully");

    } catch (error) {
        res.status(400).send("Error: "+error);
    }
}

module.exports={register,login,logout,adminRegister};