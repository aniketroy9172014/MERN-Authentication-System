import { Request, Response } from 'express';
import userModel, { IUser } from '../models/userModel.js';
import dotenv from 'dotenv';
dotenv.config();

export const getUserData= async(req: Request, res: Response)=> {
    try{
        const userId= req.user?.userId; // From userAuth middleware

        const user= await userModel.findById(userId);

        if(!user){
            return res.json({success: false, message: "User not found"});
        }

        res.json({
            success: true,
            userData:{
                name: user.name,
                email: user.email,
                isAccountVerified: user.isAccountVerified,
            }
        });

    }catch(error: any) {
        return res.json({success: false, message: error.message});
    }
}