import React, { use } from 'react';
import BlogCard from '../All Blog/BlogCard';

const RecentBlogFatching = ({ recentBlogPromise }) => {
    const datas = use(recentBlogPromise);

    return (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
            {
                datas.map(blog => <BlogCard key={blog._id} blog={blog}></BlogCard>)
            }
        </div>
    );
};

export default RecentBlogFatching;