import React, { useEffect, useState } from 'react';
import BlogCard from './BlogCard';
import { CiSearch } from 'react-icons/ci';
import axios from 'axios';

const AllBlog = () => {
    const [blogsData, setBlogsData] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true); 

    const fetchBlogs = (searchValue = '', category = '') => {
        setLoading(true); 
        axios.get(`https://assignment-11-server-chi-one.vercel.app/allblogs?search=${searchValue}&category=${category}`)
            .then((res) => {
                setBlogsData(res.data);
            })
            .catch(err => {
                console.error("Error fetching blogs:", err);
                setBlogsData([]);
            })
            .finally(() => setLoading(false)); 
    };

    // Initial load
    useEffect(() => {
        fetchBlogs();
    }, []);

    // Handle search submit
    const handleSearch = (e) => {
        e.preventDefault();
        fetchBlogs(search);
    };

    // Handle category select
    const handleCategorey = e => {
        const categoryValue = e.target.value;
        fetchBlogs('', categoryValue);
    }

    return (
        <div>
            <div className='p-5 border-b-2 border-dashed mb-5 flex justify-between flex-col md:flex-row gap-5'>
                {/* search functionality */}
                <form onSubmit={handleSearch} className='max-w-80 md:w-80'>
                    <div className='w-full flex rounded-[5px] border items-center'>
                        <input
                            type="text"
                            className='p-3 w-full outline-none'
                            name='search'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder='Search blog title...'
                        />
                        <button type='submit' className='mr-3 cursor-pointer'>
                            <CiSearch size={25} />
                        </button>
                    </div>
                </form>

                {/* category functionality */}
                <select
                    defaultValue=""
                    name='select'
                    className="select max-w-80 bg-background-color border-white"
                    onChange={handleCategorey}
                >
                    <option value="">Select a Category</option>
                    <option value="Career & Freelancing">Career & Freelancing</option>
                    <option value="Tech Tips & Tutorials">Tech Tips & Tutorials</option>
                    <option value="DevOps & Deployment">DevOps & Deployment</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Programming">Programming</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Tech News">Tech News</option>
                    <option value="Web Design">Web Design</option>
                </select>
            </div>

            {/* loading UI */}
            {loading ? (
                <div className='h-screen flex justify-center items-center'>
                    <span className="loading loading-spinner text-error"></span>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        blogsData.length > 0
                            ? blogsData.map(blog => <BlogCard blog={blog} key={blog._id} />)
                            : <p className='text-center col-span-3 text-red-500 font-bold'>No blogs found</p>
                    }
                </div>
            )}
        </div>
    );
};

export default AllBlog;
