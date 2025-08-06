import axios from 'axios';
import React from 'react';
import { CiHeart } from "react-icons/ci";
import Swal from 'sweetalert2';
import useAuth from '../../Custom Hooks/useAuth';
import { Link } from 'react-router';

const BlogCard = ({ blog }) => {
    const blogData = blog;
    const { photo, title, description, select ,_id } = blogData;
    const {user} = useAuth();

    const handleAddToWishLIst = () => {
        const {_id , ...filteredBlogData} = blog; 
        const blogDetails = {...filteredBlogData , wishLIstEmail: user.email};
        axios.post('https://assignment-11-server-chi-one.vercel.app/wishList', blogDetails , { headers: { authorization: `Bearer ${user.accessToken}` }})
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
        <div className="w-full max-w-96 bg-card_bg shadow-lg rounded-2xl overflow-hidden flex flex-col">
            {/* Blog Image */}
            <div className="h-48 overflow-hidden bg-white">
                <img
                    src={photo}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </div>

            {/* Blog Content */}
            <div className="flex flex-col flex-grow p-5 space-y-3">
                <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

                <p className="text-sm text-gray-600 line-clamp-3">
                    {description}
                </p>

                <span className="text-xs font-medium text-indigo-500 bg-indigo-100 px-3 py-1 rounded-full inline-block w-fit">
                    {select}
                </span>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-4 mt-auto border-t border-gray-200">
                    <button className="text-sm font-semibold text-white bg-gradient-to-r from-[#C943E1] to-[#6F0FEB] px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition">
                        <Link to={`/allblogs/${_id}`}>
                            Details
                        </Link>
                    </button>
                    <button className="text-gray-500 hover:text-red-500 transition" onClick={handleAddToWishLIst}>
                        <CiHeart size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};


export default BlogCard;