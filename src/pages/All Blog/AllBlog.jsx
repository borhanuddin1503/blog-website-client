import React, { useEffect, useState } from 'react';
import BlogCard from './BlogCard';
import axios from 'axios';
import { useLocation } from 'react-router';

const AllBlog = () => {
  const [blogsData, setBlogsData] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const type = location.state?.type || ''; // যদি type না থাকে → empty string
  const [category, setCategory] = useState(type);

  useEffect(() => {
    setLoading(true);

    axios
      .get(`http://localhost:3000/allblogs?search=${search}&category=${category}`)
      .then((res) => setBlogsData(res.data))
      .catch((err) => {
        console.error('Error fetching blogs:', err);
        setBlogsData([]);
      })
      .finally(() => setLoading(false));
  }, [category, search, type]);

  return (
    <div className="max-w-7xl my-5 px-4 mx-auto">
      {/* 🔍 Search & Filter Section */}
      <div className="pb-2 border-b mb-5 flex justify-between flex-col md:flex-row gap-5">
        {/* Search Input */}
        <div className="max-w-80 md:w-80 flex rounded-[5px] border items-center">
          <input
            type="text"
            className="p-3 w-full outline-none"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog title..."
          />
        </div>

        {/* Category Dropdown */}
        <select
          name="select"
          value={category}
          className="max-w-80 md:w-80 p-3 outline-none border rounded-lg bg-background-color"
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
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

      {/* 🌀 Loading & Blog List */}
      {loading ? (
        <div className="h-screen flex justify-center items-center">
          <span className="loading loading-spinner text-error"></span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-center">
          {blogsData.length > 0 ? (
            blogsData.map((blog) => <BlogCard blog={blog} key={blog._id} />)
          ) : (
            <p className="text-center col-span-4 text-red-500 font-bold">
              No blogs found
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AllBlog;
