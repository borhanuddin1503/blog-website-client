import React from 'react';
import Banner from './Banners/Banner';
import RecentBlogs from './RecentBlogs';
import Newsletter from './newsletter/Newsletter';
import StaticOne from './Static sections/StaticOne';
import StaticTwo from './Static sections/StaticTwo';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <RecentBlogs></RecentBlogs>
            <Newsletter></Newsletter>
            <StaticOne></StaticOne>
            <StaticTwo></StaticTwo>
        </div>
    );
};

export default Home;