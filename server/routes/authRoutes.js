import express from 'express';
import { isAuthenticated, login, logout, register, resetOtpCheck, resetPassword, sendLoginOtp, sendResetOtp, sendVerifyOtp, verifyEmail } from '../controllers/authController.js';
import userAuth from '../middleware/userAuth.js';

const authRouter= express.Router();

authRouter.post('/register', register);
authRouter.post('/send-login-otp', sendLoginOtp);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);
authRouter.post('/verify-account', userAuth, verifyEmail);
authRouter.get('/is-auth', userAuth, isAuthenticated);
authRouter.post('/send-reset-otp', sendResetOtp);
authRouter.post('/reset-otp-check', resetOtpCheck);
authRouter.post('/reset-password', resetPassword);


export default authRouter;