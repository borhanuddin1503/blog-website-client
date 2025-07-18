import React, { use } from 'react';
import BlogCard from '../All Blog/BlogCard';

const RecentBlogFatching = ({ recentBlogPromise }) => {
    const datas = use(recentBlogPromise);

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {
                datas.map(blog => <BlogCard key={blog._id} blog={blog}></BlogCard>)
            }
        </div>
    );
};

export default RecentBlogFatching;