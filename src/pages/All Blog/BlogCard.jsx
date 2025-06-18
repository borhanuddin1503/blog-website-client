import React from 'react';
import { CiHeart } from "react-icons/ci";

const BlogCard = ({ blog }) => {
    const { photo, title, description, select } = blog;

    return (
        <div className="w-full max-w-96 bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col">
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
                        Details
                    </button>
                    <button className="text-gray-500 hover:text-red-500 transition">
                        <CiHeart size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};


export default BlogCard;