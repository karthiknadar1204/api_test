import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const signup = async (req,res) => {
    const {name,email,password}=req.body

    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }

    const hashedPassword = bcryptjs.hashSync(password, 10)
    const newUser = {
        name,
        email,
        password:hashedPassword
    }

    const token = jwt.sign({userId:newUser.id},"dsfkjalfbebgreh",{expiresIn:"1h"})

    res.cookie("token",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",maxAge:30*24*60*60*1000})

    res.status(201).json({message:"User created successfully",user:newUser,token})
}

export const login = async (req,res) => {
    res.send("Login")
}