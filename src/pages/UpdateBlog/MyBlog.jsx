import React, { Suspense } from 'react';
import { MyBlogApiPromise } from './MyBlogApi';
import MyBlogList from './MyBlogList';
import useAuth from '../../Custom Hooks/useAuth';

const MyBlog = () => {

    const {user} = useAuth();
    const myBlogPromise = MyBlogApiPromise(user.email)

    return (
        <div>
            <Suspense fallback={<div className='h-screen w-full flex items-center justify-center'>
                <span className="loading loading-spinner text-error"></span>
            </div>}>
                <MyBlogList myBlogPromise = {myBlogPromise}></MyBlogList>
            </Suspense>
        </div>
    );
};

export default MyBlog;