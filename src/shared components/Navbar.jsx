import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import useAuth from '../Custom Hooks/useAuth';
import { LuSunMoon } from "react-icons/lu";
import { MdOutlineWbSunny } from "react-icons/md";
import useTheme from '../Custom Hooks/useTheme';


const Navbar = () => {

    const { user, signOutuser , setLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const {theme , setTheme} = useTheme();

    const handleThemeToggle = () => {
       setTheme(theme === 'light' ? 'dark' : 'light');
    }

    const links = user ?
        <>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/addBlog'>Add Blog</NavLink></li>
            <li><NavLink to='/allBlogs'>All Blogs</NavLink></li>
            <li><NavLink to='/fetauredBlog'>Fetaured Blogs</NavLink></li>
            <li><NavLink to='/myBlogs'>My Blogs</NavLink></li>
            <li><NavLink to='/wishlist'>Wishlist</NavLink></li>
        </> :
        <>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/allBlogs'>All Blogs</NavLink></li>
            <li><NavLink to='/fetauredBlog'>Fetaured Blogs</NavLink></li>
        </>

    const handleSignOut = () => {
        signOutuser()
            .then(() => {
                navigate('/', { state: { message: 'SignOut Succesfull' } })
            })
            .catch(() => {
                navigate(`/${location.pathname}`, { state: { message: 'SignOut is not Possible' } })
            })
            .finally(()=>{
                setLoading(false)
            })
    }

    return (
        <nav className={`navbar  justify-between bg-background-color py-2 shadow-xl ${theme === 'dark' && 'border-b border-gray-500'}`}>
            <div className="md:navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-background-color rounded-box z-1 mt-3 w-52 p-2 shadow text-text-color ">
                        {links}
                    </ul>
                </div>
                <img src="./images/logo.png" className='w-12 hidden lg:block' alt="" />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-5 font-semibold">
                    {links}
                </ul>
            </div>
            <div className="md:navbar-end flex">

                <button onClick={handleThemeToggle} className='cursor-pointer'>
                    {theme === 'light'? <LuSunMoon size={25}/> : <MdOutlineWbSunny size={25}/>}
                </button>

                {user ? <div className='flex gap-3 items-center ml-4'>
                    <button className='btn bg-transparent border-primary-color text-primary-color hover:bg-primary-color hover:text-white' onClick={handleSignOut}>Sign Out</button>
                    <img src={user?.photoURL} alt="" className='w-12 h-12 rounded-full' />
                </div>
                    :
                    <div className='flex gap-2 ml-4'>
                        <Link to={'signup'}><button className='btn bg-primary-color border border-primary-color text-white hover:text-primary-color hover:bg-transparent'>Sign Up</button></Link>
                        <Link to={'login'}><button className='btn  border border-primary-color text-primary-color bg-transparent hover:text-white hover:bg-primary-color'>Login</button></Link>
                    </div>}
            </div>
        </nav>
    );
};

export default Navbar;