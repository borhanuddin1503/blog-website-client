import React, { useState } from 'react';
import { FaRegEyeSlash, FaRegUser, FaRegEye } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import useAuth from '../../../Custom Hooks/UseAuth';
import { Link, useNavigate } from 'react-router';

const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { SignUp, SignInGoogle, UpdateUserInfo , setLoading} = useAuth();

    const validatePassword = (password) => {
        const regExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;
        return regExp.test(password);
    }

    const handleSignUp = e => {
        setLoading(true)
        e.preventDefault();
        setError('');
        const form = e.target;
        const formData = new FormData(form);
        const userInfo = Object.fromEntries(formData.entries());
        console.log(userInfo)
        const isValidPass = validatePassword(userInfo.password);

        if (isValidPass === true) {
            SignUp(userInfo.email, userInfo.password)
                .then(() => {
                    UpdateUserInfo({ photoURL: userInfo.photo })
                        .then(() => {
                            form.reset()
                            navigate('/', { state: { message: 'Signup Succesfull' } });
                        })
                        .catch(error => {
                            setError(error.message)
                        })
                })
                .catch(error => {
                    setError(error.message)
                })
                .finally(() => {
                    setLoading(false);
                })
        } else {
            setError('Your password must be contain 1 uppercase , 1 lowercase , 1 special character , atleast 6 character and 1 digit');
            setLoading(false)
        }
    }


    const handleSignInGoogle = () => {
        setError('')
        SignInGoogle()
            .then(() => {
                navigate('/', { state: { message: 'SignIn Succesfull' } })
            })
            .catch((error) => {
                setError(error.message)
            })
            .finally(()=>{
                setLoading(false)
            })
    }


    return (
        <div className='py-10 px-7 border rounded-2xl max-w-130 mx-auto'>
            <h2 className='text-3xl font-bold font-poppins text-center mb-10'>Sign Up</h2>
            <hr className='border border-dashed my-10 border-gray-300' />
            <form onSubmit={handleSignUp}>
                {/* get email */}
                <div>
                    <label className=" block font-medium pl-2">email</label>
                    <div className='flex items-center border-gray-200 px-2 py-3 border-b-2 gap-2'>
                        <MdOutlineEmail />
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

                {/* get Photo */}
                <div>
                    <label className=" block font-medium pl-2">Photo URL</label>
                    <div className='flex items-center border-gray-200 px-2 py-3 border-b-2 gap-2'>
                        <FaRegUser />
                        <input type="text" className=" w-full outline-none" placeholder="Photo URL" name='photo' required />
                    </div>
                </div>

                {/* error message */}
                {error && <p className='my-3 text-red-400 font-bold text-center'>{error}</p>}

                <p className='text-center my-5'>already have an account ? <Link to='/login' className='text-blue-400'>Login</Link></p>

                {/* signUp button */}
                <input type="submit" className='w-full rounded-3xl py-4 bg-gradient-to-r cursor-pointer from-[#61D6DA] to-[#E33FF6] font-bold text-[1.125rem] text-white-color' value={'Sign Up'} />
            </form>

            <p className='my-10 text-center text-orange-400'>or</p>
            <button className='w-full rounded-4xl py-4  cursor-pointer font-bold text-[1.125rem] flex items-center gap-3 justify-center border' onClick={handleSignInGoogle}>
                <img src="./images/google.png" alt="" className='w-7' />
                <h2>Sign Up with Google</h2>
            </button>
        </div>
    );
};

export default SignUp;