import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import WishList from './WishList';
import useAuth from '../../Custom Hooks/useAuth';

const MyWishList = ({ datas }) => {
    const [wishListData, setWishListData] = useState(datas);
    const { user } = useAuth();
    console.log(wishListData)

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/wishList/${id}`, { headers: { authorization: `Bearer ${user.accessToken}` } })
            .then((res) => {
                if (res.data.deletedCount) {
                    const filteredData = wishListData.filter((data) => data._id !== id);
                    setWishListData(filteredData);
                    Swal.fire({
                        title: "Deleted Successfully",
                        icon: "success",
                        draggable: false,
                        timer: '1000'
                    });
                }
            })
            .catch(() => {
                Swal.fire({
                    title: "Something wrong",
                    icon: "error",
                    draggable: false,
                    timer: '1000'
                });
            })
    }


    if (wishListData.length !== 0 && Array.isArray(wishListData)) {
        return (
            <div className="max-w-7xl mx-auto my-5">
                <table className="table-sm w-full text-center">
                    {/* head */}
                    <thead>
                        <tr className='bg-primary-color text-white'>
                            <th>
                                <label>
                                    No.
                                </label>
                            </th>
                            <th>Blog Image</th>
                            <th>Blog Title</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {wishListData.map((data, index) => <tr key={index} className='border-b border-gray-500'>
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
                            <td className='font-bold'>{data.select}</td>
                            <th>
                                <div className='flex gap-2 justify-center'>
                                    <Link to={`/allBlogs/${data.blogId}`}>
                                        <button className='py-2 px-4 border border-primary-color rounded-lg text-primary-color font-bold cursor-pointer'>Details</button>
                                    </Link>
                                    <button className='py-2 px-4 border border-primary-color cursor-pointer rounded-lg text-primary-color font-bold' onClick={() => handleDelete(data._id)}>Delete</button>
                                </div>
                            </th>
                        </tr>)}
                    </tbody>
                </table>
            </div >
        );
    }
    return (
        <div className='my-5'>
            <h2 className='font-bold text-red-500 text-2xl text-center'>No WishList Found</h2>
        </div>
    )

};

export default MyWishList;