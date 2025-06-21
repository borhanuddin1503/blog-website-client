import React, { useEffect, useState } from 'react';
import BlogCard from './BlogCard';
import { CiSearch } from 'react-icons/ci';
import axios from 'axios';
import useAuth from '../../Custom Hooks/useAuth';

const AllBlog = () => {
    const [blogsData, setBlogsData] = useState([]);
    const [search, setSearch] = useState('');
    const { setLoading } = useAuth();

    const fetchBlogs = async (searchValue = '', category = '') => {
        axios.get(`http://localhost:3000/allblogs?search=${searchValue}&category=${category}`)
            .then((res) => {
                setBlogsData(res.data);
            })
    };

    useEffect(() => {
        const loadFirst = async () => {
            setLoading(true)
            await fetchBlogs();
            setLoading(false)
        }
        loadFirst()
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchBlogs(search);
    };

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
                <select defaultValue="Pick a Category" name='select' defaultChecked='Select a Category' className="select max-w-80" onChange={handleCategorey}>
                    <option value={''}>Select a Category</option>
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

            {/* all Blogs */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    blogsData.length > 0
                        ? blogsData.map(blog => <BlogCard blog={blog} key={blog._id} />)
                        : <p className='text-center col-span-3 text-red-500 font-bold'>No blogs found</p>
                }
            </div>
        </div>
    );
};

export default AllBlog;
