import React from 'react';
import { useLoaderData } from 'react-router';

const BlogDetails = () => {
    
    const blogData =  useLoaderData();
    console.log(blogData);
    const {_id , select , title , photo , description , longDescription} = blogData;

    return (
        <div className='lg:mx-20 lg:my-5 bg-gray-100 p-5 flex flex-col gap-5 items-center'>
            <div>
                <p className='px-5 py-3 font-bold bg-red-300 text-white-color text-[.6rem] inline-block rounded-4xl'>{select}</p>
            </div>
            <h2 className='text-4xl font-bold'>{title}</h2>
            <p className='text-gray-400 leading-6 text-center'>{description}</p>
            <img src={photo} alt="" className='w-120'/>
            <p className='text-gray-400 leading-6'>{longDescription}</p>

        </div>
    );
};

export default BlogDetails;