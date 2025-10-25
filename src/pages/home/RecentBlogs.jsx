import { Suspense } from "react";
import RecentBlogFatching from "./RecentBlogFatching";
import { Link } from "react-router";


const RecentBlogs = () => {

    const recentBlogPromise = fetch('http://localhost:3000/recentBlogs').then(res => res.json());

    return (
        <div className="my-10 md:my-20 max-w-7xl mx-auto  rounded-2xl px-4">
            <h2 className="text-3xl font-bold text-center text-heading">Recent Blog <span className="text-primary-color">Section</span></h2>
            <p className="mb-10  text-center text-gray-500 leading-6">Explore our newest articles filled with inspiration, creativity, and practical wisdom for everyday life.</p>
            <Suspense fallback={<div className="flex h-screen w-full justify-center items-center"><span className="loading loading-spinner text-warning"></span></div>}>
                <RecentBlogFatching recentBlogPromise={recentBlogPromise}></RecentBlogFatching>
                <div className="mt-8 flex justify-center">
                    <Link to={'/allBlogs'}><button className="btn bg-primary-color border-none hover:scale-105">See More</button></Link>
                </div>
            </Suspense>
        </div>
    );
};

export default RecentBlogs;