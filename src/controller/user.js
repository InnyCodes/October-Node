import mongoose from "mongoose";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userODM } from "../odm/user.js";
import { envConfig } from "../config/envConfig.js";
import { validationResult } from "express-validator";


export const registerUser = async (req, res) => {

     const validate  = validationResult(req)
     if (!validate.isEmpty()) {
        return res.status(400).json({status: false, message: "valodation error", errors: validate.array()?.[0].msg})
     }
    const saltRounds = Number(envConfig.bcryprt.saltRounds)
    try {
        const { firstName, lastName, email, password, role } = req.body;

        // if (!firstName || !lastName || !email || !password ) {
        //     return res
        //         .status(400)
        //         .json({ status: false, message: "All Field are required" });
        // }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res
                .status(400)
                .json({ status: false, message: "Invalid Credentials" });
        }
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        console.log(hashedPassword);

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            role
        });
        return res.status(201).json({
            status: true,
            message: "Account Created Successfully",
            user: userODM(user),
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message });
    }
};

export const LogInUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const validate = validationResult(req)
        if (!validate.isEmpty()) {
            return res.status(400).json({status: false, message: validate.array()?.[0].msg})
        }
      
        const existingUser = await User.findOne({ email: email.toLowerCase().trim() })

        if (!existingUser) {
            return res
                .status(401)
                .json({ status: false, message: "Invalid Credentials" })
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        
        if (!isMatch) {
            return res
            .status(401)
            .json({ status: false, message: "Invalid credentials" });
        }
        const token = jwt.sign(
                {id: existingUser._id, role: existingUser.role},
                envConfig.jwt.jwtSecretKey,
                {expiresIn: envConfig.jwt.expiresIn},
        )
        return res
            .status(200)
            .json({ status: true, message: "LogIn Successful",
                user: userODM(existingUser),
                token,
             })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: error.message })
    }
}

export const isAuth = async (req,res) => {
    try {
        const existingUser = await User.findById(req.id)

        if (!existingUser) {
            return res.status(401).json({status: false, message: error.message})
        }

        return res.status(200).json({status: true, message: "successful"})
    } catch (error) {
        console.log(error);
        res.status(500).json({status: false, message: error.message})
    }
}