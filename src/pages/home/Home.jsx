import React from 'react';
import Banner from './Banners/Banner';
import RecentBlogs from './RecentBlogs';
import Newsletter from './newsletter/Newsletter';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <RecentBlogs></RecentBlogs>
            <Newsletter></Newsletter>
        </div>
    );
};

export default Home;