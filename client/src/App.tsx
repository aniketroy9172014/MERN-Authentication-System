import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Resertpassword from './pages/resertpassword';
import { ToastContainer } from 'react-toastify';
import Emailvarify from './pages/Emailvarify';
import Customer from './pages/Customer';
import Login from './pages/Login';



const App: React.FC = () => {
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/email-verify' element={<Emailvarify/>}/>
        <Route path='/reset-password' element={<Resertpassword/>}/>
        <Route path='/customer' element={<Customer/>}/>
      </Routes>
    </div>
  );
}

export default App;