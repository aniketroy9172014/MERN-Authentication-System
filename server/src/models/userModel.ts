import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  loginOtp?: string;
  loginOtpExpireAt?: number;
  verifyOtp?: string;
  verifyOtpExpireAt?: number;
  isAccountVerified?: boolean;
  resetOtp?: string;
  resetOtpExpireAt?: number;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  loginOtp: { type: String, default: '' },
  loginOtpExpireAt: { type: Number, default: 0 },
  verifyOtp: { type: String, default: '' },
  verifyOtpExpireAt: { type: Number, default: 0 },
  isAccountVerified: { type: Boolean, default: false },
  resetOtp: { type: String, default: '' },
  resetOtpExpireAt: { type: Number, default: 0 }
});

const userModel = mongoose.models.user || mongoose.model<IUser>('user', userSchema);

export default userModel;