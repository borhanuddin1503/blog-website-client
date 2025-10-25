import axios from 'axios';
import React, { use, useState } from 'react';
import { FaRegEdit } from 'react-icons/fa';
import { RiDeleteBinLine, RiH2 } from 'react-icons/ri';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyBlogList = ({ myBlogPromise }) => {
    const blogs = use(myBlogPromise);
    const [myBlogData , setMyBlogData] = useState(blogs);


    // delete funciton
    const handleDelete = async (id) => {
        const res = await axios.delete(`http://localhost:3000/myBlogs/${id}`);
        const data = await res.data;
        if(data.deletedCount){
            setMyBlogData((prev) => [...prev.filter(p => p._id !== id)])
            Swal.fire('Deleted' , 'Blog has been deleted successfully ',  'success');
        }else{
            Swal.fire('Error' , 'Something Went Wrong' , 'error')
        }
    }

    return (
        <div className='max-w-7xl mx-auto my-5'>
            {myBlogData.length > 0 ? <div className="overflow-x-auto">
            <h2 className='text-2xl font-bold text-center mb-10'>My <span className='text-primary-color'>Blogs</span></h2>
                <table className="table-sm w-full text-left">
                    {/* head */}
                    <thead>
                        <tr className='bg-primary-color text-white text-sm'>
                            <th>
                                <label>
                                    No.
                                </label>
                            </th>
                            <th>Blog Image</th>
                            <th>Blog Title</th>
                            <th>Category</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {myBlogData.map((data, index) => <tr key={index} className='border-b border-gray-500'>
                            <th>
                                <label>
                                    {index + 1}
                                </label>
                            </th>
                            <td><div className="avatar">
                                <div className="mask mask-squircle h-12 w-12">
                                    <img
                                        src={data.photo}
                                        alt="blog photo" />
                                </div>
                            </div></td>
                            <td>
                                <div className="font-bold">{data.title}</div>
                            </td>
                            <td>{data.select}</td>
                            <th className=''>
                                <div className='flex items-center gap-5'>
                                    <Link to={`/blogs/update/${data._id}`}><FaRegEdit size={20} /></Link>
                                    <button className='cursor-pointer' onClick={() => handleDelete(data._id)}><RiDeleteBinLine size={20} /></button>
                                </div>
                            </th>
                        </tr>)}
                    </tbody>
                </table>
            </div> : <div className='text-center'>
                <h2 className='font-bold text-red-500 text-2xl text-center'>No Blog Found</h2>
            </div>}
        </div>
    );
};

export default MyBlogList;