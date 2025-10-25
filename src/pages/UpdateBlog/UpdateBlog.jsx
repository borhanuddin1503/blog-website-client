import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import Swal from 'sweetalert2';
import useAuth from '../../Custom Hooks/useAuth';
import useTheme from '../../Custom Hooks/useTheme';

const UpdateBlog = () => {
    const [blog, setBlog] = useState();
    const [loading, setLoading] = useState(false);
    const params = useParams();
    const { user } = useAuth();
    const { theme } = useTheme();
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:3000/update/${params.id}`, {
            headers: { authorization: `Bearer ${user.accessToken}` }
        })
            .then((res) => setBlog(res.data))
            .finally(() => setLoading(false));
    }, [params.id, user.accessToken]);

    const handleUpdateBlog = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const blogData = Object.fromEntries(formData.entries());

        axios.put(`http://localhost:3000/blogs/${blog._id}`, blogData, {
            headers: { authorization: `Bearer ${user.accessToken}` }
        })
            .then((res) => {
                if (res.data.modifiedCount) {
                    Swal.fire({
                        title: "Blog Updated Successfully",
                        icon: "success",
                        timer: 1000,
                        showConfirmButton: false,
                    });
                    navigate('/allBlogs');
                }
            })
            .catch(() => {
                Swal.fire({
                    title: "Something went wrong",
                    icon: "error",
                    timer: 1000,
                    showConfirmButton: false,
                });
            });
    };

    if (loading) {
        return (
            <div className="h-screen flex justify-center items-center">
                <span className="loading loading-spinner text-warning"></span>
            </div>
        );
    }

    if (!blog) {
        return <h2 className='text-2xl text-red-400 font-bold text-center'>Forbidden Access</h2>;
    }

    const { title, select, description, email, photo, longDescription } = blog;

    return (
        <section className='max-w-7xl mx-auto my-5 px-4'>
            <div className={`lg:px-28 md:px-20 px-5 md:py-17 py-5 space-y-8 shadow-xl rounded-2xl ${theme === 'dark' && 'border border-gray-500'}`}>
                <div className='text-center space-y-6'>
                    <h2 className='text-5xl font-bold'>Update Blog</h2>
                    <p className='font-sans md:px-15 px-5 text-gray-500'>
                        Update your blog with new information, visuals, and descriptions.
                        Make your post more engaging and up-to-date for your readers.
                    </p>
                </div>

                <form onSubmit={handleUpdateBlog} className="space-y-5">
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                        {/* Blog Title */}
                        <div>
                            <label className="block mb-2 font-medium">Blog Title</label>
                            <input
                                type="text"
                                name="title"
                                defaultValue={title}
                                required
                                placeholder="Title"
                                className="w-full p-3 rounded-md border border-gray-400 outline-none focus:border-primary-color bg-background-color"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block mb-2 font-medium">Category</label>
                            <select
                                defaultValue={select}
                                name="select"
                                className="w-full p-3 rounded-md border border-gray-400 outline-none focus:border-primary-color bg-background-color"
                            >
                                <option value={'Career & Freelancing'}>Career & Freelancing</option>
                                <option value={'Tech Tips & Tutorials'}>Tech Tips & Tutorials</option>
                                <option value={'DevOps & Deployment'}>DevOps & Deployment</option>
                                <option value={'Mobile App Development'}>Mobile App Development</option>
                                <option value={'Cybersecurity'}>Cybersecurity</option>
                                <option value={'AI & Machine Learning'}>AI & Machine Learning</option>
                                <option value={'Programming'}>Programming</option>
                                <option value={'Web Development'}>Web Development</option>
                                <option value={'Tech News'}>Tech News</option>
                                <option value={'Web Design'}>Web Design</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block mb-2 font-medium">Description</label>
                            <input
                                type="text"
                                name="description"
                                defaultValue={description}
                                required
                                placeholder="Short Description"
                                className="w-full p-3 rounded-md border border-gray-400 outline-none focus:border-primary-color bg-background-color"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block mb-2 font-medium">User Email</label>
                            <input
                                type="text"
                                name="email"
                                value={email}
                                readOnly
                                className="w-full p-3 rounded-md border border-gray-400 outline-none bg-background-color text-gray-500"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block mb-2 font-medium">Photo URL</label>
                        <input
                            type="text"
                            name="photo"
                            defaultValue={photo}
                            required
                            placeholder="Photo URL"
                            className="w-full p-3 rounded-md border border-gray-400 outline-none focus:border-primary-color bg-background-color"
                        />
                    </div>

                    {/* Long Description */}
                    <div>
                        <label className="block mb-2 font-medium">Long Description</label>
                        <textarea
                            name="longDescription"
                            defaultValue={longDescription}
                            rows={10}
                            required
                            placeholder="Write your blog details..."
                            className="w-full resize-none p-3 rounded-md border border-gray-400 outline-none focus:border-primary-color bg-background-color"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <input
                            type="submit"
                            value="Update Blog"
                            className="w-full p-3 rounded-md bg-background-color border border-gray-400 cursor-pointer hover:bg-primary-color hover:text-white transition focus:border-primary-color"
                        />
                    </div>
                </form>
            </div>
        </section>
    );
};

export default UpdateBlog;
