import React from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import useAuth from '../../Custom Hooks/useAuth';

const AddBlog = () => {
    const { user } = useAuth();

    const handleAddBlog = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const blogData = Object.fromEntries(formData.entries());
        const finalData = {
            ...blogData,
            likes:[],
            unlikes:[]
        }

        try {
            const res = await axios.post('http://localhost:3000/blogs', finalData, {
                headers: { authorization: `Bearer ${user.accessToken}` },
            });

            if (res.data.insertedId) {
                form.reset();
                Swal.fire({
                    title: 'Blog Added Successfully',
                    icon: 'success',
                    timer: 1200,
                    showConfirmButton: false,
                });
            }
        } catch {
            Swal.fire({
                title: 'Blog Not Added',
                icon: 'error',
                timer: 1200,
                showConfirmButton: false,
            });
        }
    };

    return (
        <div className="max-w-7xl mx-auto my-10 px-4 ">
            <div className='border border-gray-300 p-4 md:p-8 rounded-xl shadow-sm'>
                <div className="text-center mb-10 space-y-4">
                    <h2 className="text-4xl font-bold">Add <span className='text-primary-color'>Blog</span></h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Share your thoughts, tips, or experiences with others. Fill out the form below to publish your new blog post.
                    </p>
                </div>

                <form onSubmit={handleAddBlog} className="space-y-6">
                    {/* Blog Title */}
                    <div>
                        <label className="block font-medium mb-2">Blog Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter blog title"
                            required
                            className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-color"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block font-medium mb-2">Category</label>
                        <select
                            name="select"
                            required
                            className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-color"
                        >
                            <option className='bg-background-color' value="">Select a Category</option>
                            <option className='bg-background-color' value="Career & Freelancing">Career & Freelancing</option>
                            <option className='bg-background-color' value="Tech Tips & Tutorials">Tech Tips & Tutorials</option>
                            <option className='bg-background-color' value="DevOps & Deployment">DevOps & Deployment</option>
                            <option className='bg-background-color' value="Mobile App Development">Mobile App Development</option>
                            <option className='bg-background-color' value="Cybersecurity">Cybersecurity</option>
                            <option className='bg-background-color' value="AI & Machine Learning">AI & Machine Learning</option>
                            <option className='bg-background-color' value="Programming">Programming</option>
                            <option className='bg-background-color' value="Web Development">Web Development</option>
                            <option className='bg-background-color' value="Tech News">Tech News</option>
                            <option className='bg-background-color' value="Web Design">Web Design</option>
                        </select>
                    </div>

                    {/* Short Description */}
                    <div>
                        <label className="block font-medium mb-2">Short Description</label>
                        <input
                            type="text"
                            name="description"
                            placeholder="Enter short description"
                            required
                            className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-color"
                        />
                    </div>

                    {/* User Email */}
                    <div>
                        <label className="block font-medium mb-2">User Email</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            readOnly
                            className="w-full border border-gray-400 rounded-md p-3  cursor-not-allowed focus:ring-primary-color"
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block font-medium mb-2">Photo URL</label>
                        <input
                            type="text"
                            name="photo"
                            placeholder="Enter image URL"
                            required
                            className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-color"
                        />
                    </div>

                    {/* Long Description */}
                    <div>
                        <label className="block font-medium mb-2">Long Description</label>
                        <textarea
                            name="longDescription"
                            rows="8"
                            placeholder="Write your blog content here..."
                            required
                            className="w-full border border-gray-400 rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-primary-color"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full bg-primary-color cursor-pointer text-white font-medium py-3 rounded-md hover:bg-primary/90 transition"
                        >
                            Create Blog
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBlog;
