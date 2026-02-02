import { Request, Response, NextFunction } from 'express';
import JWT from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config(); // Load .env

const userAuth= async(req: Request, res: Response, next: NextFunction)=> {
    const token = req.cookies?.token;

    if(!token){
        return res.json({success: false, message: 'Not Authorized. Login Again'});
    }

    try{
        const tokenDecode= JWT.verify(token, process.env.JWT_SECRET as string) as { id?: string };

        if(tokenDecode.id){
            req.user = { userId: tokenDecode.id }; // Storeing user ID here
        }else{
            return res.json({success: false, message: 'Not Authorized. Login Again'});
        }
        return next();

    } catch(error: any) {
        return res.json({success: false, message: error.message});
    }
}

export default userAuth;