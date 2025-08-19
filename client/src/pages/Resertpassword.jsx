import React, { useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Resertpassword = () => {
  const { backendUrl, isLoggedin, userData, getUserData} = useContext(AppContext);
  axios.defaults.withCredentials = true;

  const navigate = useNavigate();
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [showNPasswordRules, setShowNewPasswordRules] = useState(false);
  const [showConfirmPasswordRules, setShowConfirmPasswordRules] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [isOtpSubmited, setIsOtpSubmited] = useState(false)

  const inputRefs= useRef([]);

  const handlerInput= (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown= (e, index) =>{
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }

  const handlePaste = (e)=> {
    const paste= e.clipboardData.getData('text');
    if (paste.length === 6) {
      paste.split('').forEach((char, index) => {
        if (inputRefs.current[index]) {
          inputRefs.current[index].value = char;
          inputRefs.current[index].focus();
        }
      });
    }
  }

  const onSubmitEmail= async (e)=> {
    e.preventDefault();
    try {
      const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp', {email});
      data.success ? toast.success(data.message) : toast.error(data.message);
      data.success && setIsEmailSent(true);

    } catch(error) {
      toast.error(error.message)
    }
  }

  const onSubmitOtp= async (e) => {
    e.preventDefault();
    console.log("OTP form submitted");
      try {
        const otp = inputRefs.current.map(e => e.value).join('');

        if (otp.length !== 6) {
          toast.error('Please enter a valid OTP');
          return;
        }else{
          console.log("OTP length checked");
        }
      
        console.log("OTP: ", otp);
        console.log("Email: ", email);
        console.log("Backend URL: ", backendUrl);
        const {data}= await axios.post(backendUrl + '/api/auth/reset-otp-check', {email, otp});
        if (data.success){
          toast.success(data.message);
          setIsOtpSubmited(true);
        } else{
          console.log("OTP API not called successfully");
          toast.error(data.message);
        }
      }catch (error){
        toast.error(error.message);
      }
  }

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {

      // validate password
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#&$])[A-Za-z\d@#&$]{8,}$/;
      if (!passwordRegex.test(newPassword) || !passwordRegex.test(confirmPassword)) {
        toast.error("Password must be at least 8 characters, include uppercase, lowercase, number, and one special character (@#$&).");
        return;
      }

      const {data} = await axios.post(backendUrl + '/api/auth/reset-password', {email, newPassword, confirmPassword});
      if (data.success) {
        toast.success(data.message);
        setEmail('');
        setNewPassword('');
        setIsOtpSubmited(false);
        setIsEmailSent(false);
        navigate('/login');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen 
    px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>

      <img onClick={() => navigate('/')} src={assets.logo} alt='' 
            className= 'absolute left-15 sm:left-20 top-6 w-28 sm:w-32 cursor-pointer'/>
      
{/* Reset Password Email Form */}

  {!isEmailSent && 
      <form onSubmit={onSubmitEmail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password OTP</h1>
        <p className='text-center mb-6 text-indigo-300'>
          Enter your registered email
        </p>

        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
        rounded-full bg-[#333A5C]'>
          <img src={assets.mail_icon} alt="" />
          <input 
            onChange={e => setEmail(e.target.value)} 
            value={email} 
            className='bg-transparent outline-none flex-1 text-white' 
            type="email" 
            placeholder="Registered Email Id" 
            required/>
        </div>
        <button type="submit" className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900
          text-white font-medium'>Submit</button>
      </form>
  }



{/* Reset Password OTP Form */}

  {!isOtpSubmited && isEmailSent && 
      <form onSubmit={onSubmitOtp} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password OTP</h1>
        <p className='text-center mb-6 text-indigo-300'>
          Enter the 6-digit code send to {email || 'your email'}
        </p>

        <div className='flex justify-between mb-8' onPaste={handlePaste}>
          {Array(6).fill(0).map((_, index)=>(
            <input type="text" maxLength='1' key={index} required
            className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md'
            ref={e => inputRefs.current[index]= e}
            onInput={(e) => handlerInput(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>
        <button type="submit" className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900
         text-white rounded-full'>Submit</button>
      </form>
  }


{/* Reset Password New Password Form */}

  {isOtpSubmited && isEmailSent && 
      <form onSubmit={onSubmitNewPassword} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>New Password</h1>
        <p className='text-center mb-6 text-indigo-300'>
          Enter New Password
        </p>
        
        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
        rounded-full bg-[#333A5C]'>
          <img src={assets.lock_icon} alt="" />
          <input 
          onChange={e => setNewPassword(e.target.value)} 
          value={newPassword} 
          className='bg-transparent outline-none flex-1 text-white' 
          type={showPassword ? "text" : "password"}
          placeholder="New Password"
          onFocus={() => {setShowNewPasswordRules(true), setShowConfirmPasswordRules(false)}}   // 👈 show on focus
          required/>

          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            className="focus:outline-none text-white"
          >
            {showPassword ? (
              <img src={assets.eye_open_icon} alt="Hide password" 
              className="w-5 h-5 filter invert sepia saturate-500 hue-rotate-200"
              style={{ filter: 'invert(78%) sepia(16%) saturate(537%) hue-rotate(203deg) brightness(96%) contrast(92%)' }} 
              />
            ) : (
              <img src={assets.eye_closed_icon} alt="Show password" 
              className="w-5 h-5 filter invert sepia saturate-500 hue-rotate-200"
              style={{ filter: 'invert(78%) sepia(16%) saturate(537%) hue-rotate(203deg) brightness(96%) contrast(92%)' }} 
              />
            )}
          </button>
        </div>

        {/* showNPasswordRules */}
        {showNPasswordRules  && (
              <ul className="text-xs text-red-300 mt-2 mb-4">
                <li className={newPassword.length >= 8 ? "text-green-300" : ""}>• Minimum 8 characters</li>
                <li className={/[A-Z]/.test(newPassword) ? "text-green-300" : ""}>• At least one uppercase letter</li>
                <li className={/[a-z]/.test(newPassword) ? "text-green-300" : ""}>• At least one lowercase letter</li>
                <li className={/\d/.test(newPassword) ? "text-green-300" : ""}>• At least one number</li>
                <li className={/[@#$&]/.test(newPassword) ? "text-green-300" : ""}>• At least one special character (@#&%)</li>
              </ul>
            )}

        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
        rounded-full bg-[#333A5C]'>
          <img src={assets.lock_icon} alt="" />
          <input 
          onChange={e => setConfirmPassword(e.target.value)} 
          value={confirmPassword} 
          className='bg-transparent outline-none flex-1 text-white' 
          type={showPassword ? "text" : "password"}
          placeholder="Confirm Password"
          onFocus={() => {setShowConfirmPasswordRules(true), setShowNewPasswordRules(false)}}   // 👈 show on focus
          required/>

          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            className="focus:outline-none text-white"
          >
            {showPassword ? (
              <img src={assets.eye_open_icon} alt="Hide password" 
              className="w-5 h-5 filter invert sepia saturate-500 hue-rotate-200"
              style={{ filter: 'invert(78%) sepia(16%) saturate(537%) hue-rotate(203deg) brightness(96%) contrast(92%)' }} 
              />
            ) : (
              <img src={assets.eye_closed_icon} alt="Show password" 
              className="w-5 h-5 filter invert sepia saturate-500 hue-rotate-200"
              style={{ filter: 'invert(78%) sepia(16%) saturate(537%) hue-rotate(203deg) brightness(96%) contrast(92%)' }} 
              />
            )}
          </button>
        </div>

        {/* show Confirm Password Rules */}
        {showConfirmPasswordRules  && (
              <ul className="text-xs text-red-300 mt-2 mb-4">
                <li className={confirmPassword.length >= 8 ? "text-green-300" : ""}>• Minimum 8 characters</li>
                <li className={/[A-Z]/.test(confirmPassword) ? "text-green-300" : ""}>• At least one uppercase letter</li>
                <li className={/[a-z]/.test(confirmPassword) ? "text-green-300" : ""}>• At least one lowercase letter</li>
                <li className={/\d/.test(confirmPassword) ? "text-green-300" : ""}>• At least one number</li>
                <li className={/[@#$&]/.test(confirmPassword) ? "text-green-300" : ""}>• At least one special character (@#&%)</li>
              </ul>
            )}

        <button type="submit" className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900
          text-white font-medium'>Submit</button>
      </form>
  }

    </div>
  )
}

export default Resertpassword
