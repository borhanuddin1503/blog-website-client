import React from 'react';
import Banner from './Banners/Banner';
import RecentBlogs from './RecentBlogs';
import Newsletter from './newsletter/Newsletter';
import StaticOne from './Static sections/StaticOne';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <RecentBlogs></RecentBlogs>
            <Newsletter></Newsletter>
            <StaticOne></StaticOne>
        </div>
    );
};

export default Home;