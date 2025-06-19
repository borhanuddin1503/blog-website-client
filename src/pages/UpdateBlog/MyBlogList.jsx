import React, { use } from 'react';
import { FaRegEdit } from 'react-icons/fa';
import { Link } from 'react-router';

const MyBlogList = ({ myBlogPromise }) => {

    const myBlogData = use(myBlogPromise);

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
                        <th>Update</th>
                    </tr>
                </thead>
                <tbody>
                    {/* row 1 */}
                    {myBlogData.map(( data , index) => <tr key={index}>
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
                                            src= {data.photo}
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
                            <Link to={`/blogs/update/${data._id}`}><FaRegEdit  size={20}/></Link>
                        </th>
                    </tr>)}
                </tbody>
            </table>
        </div>
    );
};

export default MyBlogList;