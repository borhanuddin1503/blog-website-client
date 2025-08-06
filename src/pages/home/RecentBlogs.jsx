import { Suspense } from "react";
import RecentBlogFatching from "./RecentBlogFatching";
import { Link } from "react-router";


const RecentBlogs = () => {

    const recentBlogPromise = fetch('https://assignment-11-server-chi-one.vercel.app/recentBlogs').then(res => res.json());

    return (
        <div className="my-5 md:my-20 border rounded-2xl p-5">
            <h2 className="my-10 text-2xl font-bold text-center text-heading">Recent Blog Section</h2>
            <Suspense fallback={<div className="flex h-screen w-full justify-center items-center"><span className="loading loading-spinner text-warning"></span></div>}>
                <RecentBlogFatching recentBlogPromise={recentBlogPromise}></RecentBlogFatching>
                <div className="mt-8 flex justify-center">
                    <Link to={'/allBlogs'}><button className="btn hover:bg-amber-500">See More</button></Link>
                </div>
            </Suspense>
        </div>
    );
};

export default RecentBlogs;