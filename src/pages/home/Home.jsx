import React from 'react';
import Banner from './Banners/Banner';
import RecentBlogs from './RecentBlogs';
import Newsletter from './newsletter/Newsletter';
import StaticOne from './Static sections/StaticOne';
import StaticTwo from './Static sections/StaticTwo';
import BlogCategories from '../All Blog/BlogCategory';
import Faq from './Faq';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <BlogCategories></BlogCategories>
            <RecentBlogs></RecentBlogs>
            <Newsletter></Newsletter>
            <StaticOne></StaticOne>
            <Faq></Faq>
            <StaticTwo></StaticTwo>
        </div>
    );
};

export default Home;