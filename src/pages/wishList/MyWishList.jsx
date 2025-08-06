import axios from 'axios';
import React, {  useState } from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import WishList from './WishList';
import useAuth from '../../Custom Hooks/useAuth';

const MyWishList = ({ datas }) => {
    const [wishListData, setWishListData] = useState(datas);
    const{user} = useAuth();

    const handleDelete = (id) => {
        console.log(id)
        axios.delete(`https://assignment-11-server-chi-one.vercel.app/wishList/${id}` , { headers: { authorization: `Bearer ${user.accessToken}` } })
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
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                <label>
                                    No.
                                </label>
                            </th>
                            <th>Blog Title</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {wishListData.map((data, index) => <tr key={index}>
                            <th>
                                <label>
                                    {index + 1}
                                </label>
                            </th>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img
                                                src={data.photo}
                                                alt="blog photo" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{data.title}</div>
                                    </div>
                                </div>
                            </td>
                            <td>{data.select}</td>
                            <th>
                                <div className='flex gap-2'>
                                    <button className='btn'><Link to={`/allblogs/${data._id}`}>Details</Link></button>
                                    <button className='btn' onClick={() => handleDelete(data._id)}>Delete</button>
                                </div>
                            </th>
                        </tr>)}
                    </tbody>
                </table>
            </div>
        );
    }
    return (
        <h2 className='font-bold text-red-500 text-4xl text-center'>No WishList Found</h2>
    )

};

export default MyWishList;