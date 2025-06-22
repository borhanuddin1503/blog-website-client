import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import useAuth from '../Custom Hooks/useAuth';

const Navbar = () => {

    const { user, signOutuser , setLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();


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
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <img src="./images/logo.png" className='w-12 hidden lg:block' alt="" />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-8 font-semibold">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                {user ? <div className='flex gap-3 items-center'>
                    <button className='btn' onClick={handleSignOut}>Sign Out</button>
                    <img src={user?.photoURL} alt="" className='w-12 h-12 rounded-full' />
                </div>
                    :
                    <div className='flex gap-2'>
                        <button className='btn'><Link to={'signup'}>Sign Up</Link></button>
                        <button className='btn'><Link to={'login'}>Login</Link></button>
                    </div>}
            </div>
        </div>
    );
};

export default Navbar;