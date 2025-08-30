import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
export const register = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, password, role } = req.body;
        // console.log(fullName,email,phoneNumber,password,role);
        if (!fullName || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something goes wrong",
                success: false,
            })
        }
        const file=req.file;
        const fileUri=getDataUri(file);
        const cloudResponse=await cloudinary.uploader.upload(fileUri)
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exists with this email.',
                success: false
            })
        }
        const hashedPassword = await bcrypt.hash(password, 5);
        await User.create({
            fullName, email, phoneNumber, password: hashedPassword, role,profile:{
                profilePhoto:cloudResponse.secure_url
            }
        })

        return res.status(201).json({
            message: "account created successfully",
            success: true,
        })
    } catch (error) {
        console.log(error);
    }
}

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something goes wrong",
                success: false,
            })
        }
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: 'Incorrect email or password',
                success: false
            })
        }
        const isPassword = await bcrypt.compare(password, user.password);
        if (!isPassword) {
            return res.status(400).json({
                message: 'Incorrect email or password',
                success: false
            })
        }
        if (role != user.role) {
            return res.status(400).json({
                message: "account does not match with current role",
                success: false,
            })
        }
        const tokenData = {
            userId: user._id
        }
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }
        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'strict' }).json({
            message: `welcome ${user.fullName}`,
            user,
            success: true   
        })
    } catch (error) {
        console.log(error);
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,   
            secure: true,     
            sameSite: "strict"
        });

        return res.status(200).json({
            message: "Logout successfully",
            success: true,
        });

    } catch (error) {
        console.log(error);
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, bio, skills } = req.body;
        let file = req.file;
        let fileUri=getDataUri(file);
        let cloudResponse=await cloudinary.uploader.upload(fileUri);    

        let skillsArray;
        if (skills) {
            skillsArray = skills.split(',');
        }
        const userId = req.id;
        let user =await User.findById(userId);
        if (!user) {
            return res.status(400).json({
                message: "User not found",
                success: false,
            })
        }
        if (fullName) user.fullName = fullName
        if (email) user.email = email
        if (phoneNumber) user.phoneNumber = phoneNumber
        if (bio) user.profile.bio = bio
        if (skills) user.profile.skills = skillsArray
        if(cloudResponse){
            user.profile.resume=cloudResponse.secure_url //save the cloudinary url
            user.profile.resumeOriginalName=file.originalname
        }


        await user.save();
        user = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }
        return res.status(200).json({
            message: "profile updated successfully",
            user,
            success: true,
        })
    } catch (error) {
        console.log(error);
    }
}