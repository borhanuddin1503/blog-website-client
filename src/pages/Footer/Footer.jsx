import React from 'react';
import useAuth from '../../Custom Hooks/useAuth';
import { NavLink } from 'react-router';

const Footer = () => {

    const {user} = useAuth();

    const links =  user?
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

    return (
        <footer className="footer sm:footer-horizontal text-text-color place-items-center p-10 bg-black text-white">
            <aside>
                <img src="./images/logo.png" alt="" className='w-12' />
                <p>
                    Tech Blog.
                    <br />
                    
                </p>
            </aside>
            <nav>
                <h6 className="footer-title">Services</h6>
                {links}
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Contact</a>
                <a className="link link-hover">Jobs</a>
                <a className="link link-hover">Press kit</a>
            </nav>
            <nav>
                <h6 className="footer-title">Legal</h6>
                <a className="link link-hover">Terms of use</a>
                <a className="link link-hover">Privacy policy</a>
                <a className="link link-hover">Cookie policy</a>
            </nav>
        </footer>
    );
};

export default Footer;