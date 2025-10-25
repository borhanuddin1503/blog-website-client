import React, { useState } from 'react';
import { FaRegEyeSlash, FaRegUser, FaRegEye } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";
import useAuth from '../../../Custom Hooks/UseAuth';
import { Link, useLocation, useNavigate } from 'react-router';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    
    const { LogIn, SignInGoogle , setLoading } = useAuth();
    const reservedLocation = (location?.state?.from);
    
    
    const handleLogin = e => {
        setLoading(true)
        e.preventDefault();
        setError('');
        const form = e.target;
        const formData = new FormData(form);
        const userInfo = Object.fromEntries(formData.entries());
        
        LogIn(userInfo.email, userInfo.password)
            .then(() => {
                navigate(`${reservedLocation || '/'}`, { state: { message: 'Login Succesfull' } });
                form.reset()
            })
            .catch(error => {
                setError(error.message);
                navigate(`/login`, { state: { message: 'invalid email or password' } });

            })
            .finally(()=>{
                setLoading(false)
            })
    }

    const handleSignInGoogle = () => {
        setError('')
        SignInGoogle()
            .then(() => {
                navigate(`${reservedLocation || '/'}`, { state: { message: 'SignIn Succesfull' } })
            })
            .catch((error) => {
                setError(error.message)
            })
            .finally(()=>{
                setLoading(false)
            })
    }


    return (
        <div className='py-10 px-7 border rounded-2xl max-w-130 mx-auto my-5'>
            <h2 className='text-3xl font-bold font-poppins text-center mb-10'>Log In</h2>
            <hr className='border border-dashed my-10 border-gray-300' />
            <form onSubmit={handleLogin}>
                {/* get email */}
                <div>
                    <label className=" block font-medium pl-2">email</label>
                    <div className='flex items-center border-gray-200 px-2 py-3 border-b-2 gap-2'>
                        <FaRegUser />
                        <input type="email" className=" w-full outline-none" placeholder="Email" name='email' required />
                    </div>
                </div>

                {/* get password */}
                <div className='my-10'>
                    <label className=" block font-medium pl-2">password</label>
                    <div className='flex items-center border-gray-200 px-2 py-3 border-b-2 gap-2'>
                        <RiLockPasswordLine />
                        <input type={`${showPassword ? 'text' : 'password'}`} className=" w-full outline-none" placeholder="Password" name='password' required />

                        <div onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </div>
                    </div>
                </div>

                {/* error message */}
                {error && <p className='my-3 text-red-400 font-bold text-center'>{error}</p>}

                <p className='text-center my-2'>new to this website? <Link to='/signup' className='text-blue-400'>Sign Up</Link></p>

                {/* signUp button */}
                <input type="submit" className='w-full rounded-3xl py-4 bg-gradient-to-r cursor-pointer from-[#61D6DA] to-[#E33FF6] font-bold text-[1.125rem] text-white-color' value={'Login'} />
            </form>

            <p className='my-10 text-center text-orange-400'>or</p>
            <button className='w-full rounded-4xl py-4  cursor-pointer font-bold text-[1.125rem] flex items-center gap-3 justify-center border' onClick={handleSignInGoogle}>
                <img src="./images/google.png" alt="" className='w-7' />
                <h2>Sign Up with Google</h2>
            </button>
        </div>
    );
};

export default Login;