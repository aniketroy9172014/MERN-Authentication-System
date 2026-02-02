import React, { use, useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useRef } from 'react'

const Login = () => {

  const navigate = useNavigate()
  const {backendUrl, setIsLoggedin, getUserData}= useContext(AppContext)

  const [showPassword, setShowPassword] = useState(false);
  const [state, setState] = useState('Login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPasswordRules, setShowPasswordRules] = useState(false);
  const [showLoginOtp, setShowLoginOtp] = useState(false);
  const inputRefs= useRef([]);

  const onSubmitHandeler = async (e) => {
    try{
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if(state === 'Sign up') {

        //validate password
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#&$])[A-Za-z\d@#&$]{8,}$/;
        if (!passwordRegex.test(password)) {
          toast.error("Password must be at least 8 characters, include uppercase, lowercase, number, and one special character (@#$&).");
          return;
        }

        const {data}= await axios.post(backendUrl + '/api/auth/register', {name, email, password})

        if(data.success) {
          //setIsLoggedin(true)
          setEmail('')
          setPassword('')
          setState('Login')
          toast.success('Account created successfully! Please login.')
        }else{
          toast.error(error.message)
        }

      }else {
        const {data}= await axios.post(backendUrl + '/api/auth/send-login-otp', {email, password})

        if(data.success) {
          setShowLoginOtp(true)
          toast.success('Login OTP sent to your email!')
        }else{
          toast.error(error.message)
        }
      }
      
    } catch(error) {
      toast.error(error.message)
    }
  }

  const onSubmitLoginOtp = async (e) => {
    try{
      e.preventDefault();
      const otp = inputRefs.current.map(e => e.value).join('');
      
      if (otp.length !== 6) {
        toast.error('Please enter a valid 6-digit OTP');
        return;
      }
      
      const {data} = await axios.post(backendUrl + '/api/auth/login', {email, otp});

      if (data.success) {
        toast.success('Login successful!');
        setIsLoggedin(true);
        setShowLoginOtp(false);
        getUserData()
        navigate('/');
        setEmail('')
        setPassword('')
      } else {
        toast.error(data.message);
      }
    }catch(error) {
      toast.error(error.message)
    }
  }

  const handleNameChange= (e) => {
    const input= e.target.value;

    const formatted= input
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    setName(formatted);
  };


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

  return (
    <div className='flex items-center justify-center min-h-screen 
    px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>
      
      <img onClick={() => navigate('/')} src={assets.logo} alt='' className= 'absolute left-15 sm:left-20 top-6 w-28 sm:w-32 cursor-pointer'/>
      
    {!showLoginOtp &&
      <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96
      text-indigo-300 text-sm'>

        <h2 className='text-3xl font-semibold text-white text-center mb-2'>{state === 'Sign up' ? 'Create Account' : 'Login'}</h2>
        <p className='text-center text-sm mb-8'>{state === 'Sign up' ? 'Create your account' : 'Login to account!'}</p>

        <form onSubmit={onSubmitHandeler}>
          {state === 'Sign up' && (
            <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
            rounded-full bg-[#333A5C]'>
              <img src={assets.person_icon} alt="" />
              <input 
              onChange={handleNameChange} 
              value={name} 
              className='bg-transparent outline-none flex-1' 
              type="text" 
              placeholder="Full Name"
              onFocus={() => setShowPasswordRules(false)}
              required/>
            </div>
        )}

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
          rounded-full bg-[#333A5C]'>
            <img src={assets.mail_icon} alt="" />
            <input 
            onChange={e => setEmail(e.target.value)} 
            value={email} 
            className='bg-transparent outline-none flex-1' 
            type="email" 
            placeholder="Email ID"
            onFocus={() => setShowPasswordRules(false)}
            required/>
          </div>

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5
          rounded-full bg-[#333A5C]'>
            <img src={assets.lock_icon} alt="" />
            <input 
            onChange={e => setPassword(e.target.value)} 
            value={password} 
            className='bg-transparent outline-none flex-1' 
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onFocus={() => setShowPasswordRules(true)}   // 👈 show on focus
            //onBlur={() => setShowPasswordRules(false)}   // 👈 hide when focus lost
            required/>

            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)} // 👈 hide rules when toggling password visibility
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

          {state === 'Sign up' && showPasswordRules  && (
              <ul className="text-xs text-red-300 mt-2 mb-4">
                <li className={password.length >= 8 ? "text-green-300" : ""}>• Minimum 8 characters</li>
                <li className={/[A-Z]/.test(password) ? "text-green-300" : ""}>• At least one uppercase letter</li>
                <li className={/[a-z]/.test(password) ? "text-green-300" : ""}>• At least one lowercase letter</li>
                <li className={/\d/.test(password) ? "text-green-300" : ""}>• At least one number</li>
                <li className={/[@#$&]/.test(password) ? "text-green-300" : ""}>• At least one special character (@#&%)</li>
              </ul>
            )}

          {state === 'Login' && (
            <p onClick={() => navigate('/reset-password')} className='mb-4 text-indigo-500 cursor-pointer'>Forgot Password</p>
          )}

          <button className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900
          text-white font-medium'>{state}</button>
        </form>
        {state === 'Sign up' ? 
        (
        <p className='text-gray-400 text-center text-xs mt-4'>'Already have an account?'
          <span onClick={()=> {setState('Login'), setName(''), setEmail(''), setPassword('')}} className='text-blue-400 cursor-pointer underline'>'Login'</span>
        </p>
        ) : 
        (
        <p className='text-gray-400 text-center text-xs mt-4'>'Create your account'
          <span onClick={()=> {setState('Sign up'), setName(''), setEmail(''), setPassword('')}} className='text-blue-400 cursor-pointer underline'>'Sign up'</span>
        </p>
        )
        }

      </div>
    }

      {showLoginOtp && 
        <form onSubmit={onSubmitLoginOtp} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Login OTP</h1>
          <p className='text-center mb-6 text-indigo-300'>
            Enter the 6-digit code send to {email || 'your email'}.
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
          <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900
          text-white rounded-full'>Login</button>
        </form>
    }
    </div>
  )
}

export default Login
