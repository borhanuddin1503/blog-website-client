import axios from 'axios';
import React from 'react';
import { CiHeart } from "react-icons/ci";
import Swal from 'sweetalert2';
import useAuth from '../../Custom Hooks/useAuth';
import { Link } from 'react-router';
import useTheme from '../../Custom Hooks/useTheme';

const BlogCard = ({ blog }) => {
    const blogData = blog;
    const { photo, title, description, select, _id } = blogData;
    const { user } = useAuth();
    const { theme } = useTheme();

    const handleAddToWishLIst = () => {
        const { _id, ...filteredBlogData } = blog;
        const blogDetails = { blogId: _id, ...filteredBlogData, wishLIstEmail: user.email };
        axios.post('http://localhost:3000/wishList', blogDetails, { headers: { authorization: `Bearer ${user.accessToken}` } })
            .then((res) => {
                if (res.data.insertedId) {
                    Swal.fire({
                        title: "Blog Added To WishList",
                        icon: "success",
                        draggable: false,
                        timer: '1000'
                    });
                }
            })
            .catch(() => {
                Swal.fire({
                    title: "blog Dosent Addeded",
                    icon: "error",
                    draggable: false,
                    timer: '1000'
                });
            })
    }

    return (
        <div className={`w-full bg-card_bg shadow-lg rounded-2xl overflow-hidden flex flex-col ${theme === 'dark' && 'border border-gray-500'}`}>
            {/* Blog Image */}
            <div className="h-48 overflow-hidden">
                <img
                    src={photo}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </div>

            {/* Blog Content */}
            <div className="flex flex-col flex-grow p-5 space-y-3">
                <h2 className="text-lg font-medium ">{title}</h2>
                <div className='mt-auto'>
                    <span className="text-xs font-medium text-indigo-500 bg-indigo-100 px-3 py-1 rounded-full inline-block w-fit">
                        {select}
                    </span>
                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-4 mt-4  border-t border-gray-200">
                        <button className="text-sm font-semibold py-1 text-primary-color px-4 border border-primary-color rounded-lg shadow-md hover:opacity-90 transition">
                            <Link to={`/allBlogs/${_id}`}>
                                Details
                            </Link>
                        </button>
                        <button className="text-gray-500 hover:text-red-500 transition cursor-pointer" onClick={handleAddToWishLIst}>
                            <CiHeart size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default BlogCard;