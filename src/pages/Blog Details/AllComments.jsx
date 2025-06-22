import React, {  useEffect, useState } from 'react';

const AllComments = ({ commentsInfo }) => {
    const [comments , setComments] = useState(commentsInfo);
    
    useEffect(()=>{
        setComments(commentsInfo)
    }, [commentsInfo])

    return (
        <div>
            {comments?.length > 0 ?
                comments.map(comment => {
                    const { _id, userProfile, userName, commentText } = comment;
                    return (
                        <div key={comment._id} className='w-full p-5 border rounded-2xl flex flex-col gap-5 mt-3'>
                            <div className='flex gap-3 items-center'>
                                <img src={userProfile} alt="" className='w-12 h-12 rounded-full' />
                                <h2 className='text-[1.25rem] font-bold'>{userName}</h2>
                            </div>
                            <div>
                                <p>{commentText}</p>
                            </div>
                        </div>
                    )
                })
                : ''}
        </div>
    );
};

export default AllComments;