import React, { Suspense } from 'react';
import { Link, useLoaderData } from 'react-router';
import useAuth from '../../Custom Hooks/useAuth';
import axios from 'axios';
import Swal from 'sweetalert2';
import AllComments from './AllComments';
import { commentsPromise } from './CommentsPromise';
import CommnetFatching from './CommnetFatching';

const BlogDetails = () => {

    const blogData = useLoaderData();
    console.log(blogData);
    const { _id, select, title, photo, description, longDescription, email } = blogData;
    const { user } = useAuth();
    console.log(user)


    const handleAddComment = e => {
        e.preventDefault();
        const commentText = e.target.commentText.value;
        const form = e.target;
        const commentInfo = {
            blogsId: _id,
            userName: user.email,
            userProfile: user.photoURL,
            commentText,
        }
        axios.post('https://assignment-11-server-chi-one.vercel.app/comments', commentInfo)
            .then((res) => {
                if (res.data.insertedId) {
                    form.reset();
                    Swal.fire({
                        title: "Commented Successfully",
                        icon: "success",
                        draggable: false,
                        timer: '1000'
                    });
                }
            })
            .catch(() => {
                Swal.fire({
                    title: "Something Problem",
                    icon: "error",
                    draggable: false,
                    timer: '1000'
                });
            })
    }

    return (
        <div className='lg:mx-20 lg:my-5 bg-gray-color p-5 flex flex-col gap-5 items-center'>
            <div className='flex gap-2'>
                <p className='px-5 py-3 font-bold bg-red-300 text-white-color text-[.6rem] inline-block rounded-4xl'>{select}</p>
                {
                    email === user.email ? <p className='px-5 py-3 font-bold bg-red-300 text-white-color text-[.6rem] inline-block rounded-4xl'> <Link to={`/blogs/update/${_id}`} >Update</Link></p> : ''
                }
            </div>
            <h2 className='text-4xl font-bold'>{title}</h2>
            <p className='text-gray-400 leading-6 text-center'>{description}</p>
            <img src={photo} alt="" className='md:w-120 w-full' />
            <p className='text-gray-400 leading-6'>{longDescription}</p>
            <hr className='my-5 border w-full border-dashed' />

            <div className='mb-5 w-full max-w-125'>
                <h2 className='font-bold text-2xl mb-4'>Comments</h2>

                {/* creat comments */}
                {
                    email === user.email ? <h2 className='text-red-400 font-bold text-2xl'>Can not comment on your own blog</h2> :
                        <form onSubmit={handleAddComment}>
                            <div className='w-full p-5 border rounded-2xl flex flex-col gap-5'>
                                <div className='flex gap-3 items-center'>
                                    <img src={user.photoURL} alt="" className='w-12 h-12 rounded-full' />
                                    <h2 className='text-[1.25rem] font-bold'>{user.email}</h2>
                                </div>
                                <div>
                                    <textarea name="commentText" id="" rows={3} className='border rounded-[10px] p-[5px] resize-none w-full'></textarea>
                                </div>
                                <div className='flex justify-end'>
                                    <input type='submit' className='btn bg-button-color text-white-color' value={'Comment'}></input>
                                </div>
                            </div>
                        </form>
                }

                {/* all comments */}
                <div>
                    <Suspense fallback={<div className='h-screen w-full flex items-center justify-center'><span className="loading loading-spinner text-warning"></span></div>}>
                        <CommnetFatching commentsPromise={commentsPromise(_id)}></CommnetFatching>
                    </Suspense>
                </div>

            </div>

        </div>
    );
};

export default BlogDetails;