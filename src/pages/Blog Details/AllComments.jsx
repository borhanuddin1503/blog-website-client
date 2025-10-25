import React, { useEffect, useState } from 'react';
import useAuth from '../../Custom Hooks/useAuth';
import axios from 'axios';

const AllComments = ({ commentsInfo }) => {
    const [comments, setComments] = useState(commentsInfo || []);
    const [replyText, setReplyText] = useState('');
    const [activeCommentId, setActiveCommentId] = useState(null);
    const { user } = useAuth();

    // 🔹 Parent থেকে comments আসলে update করো
    useEffect(() => {
        setComments(commentsInfo || []);
    }, [commentsInfo]);

    const handleReplySubmit = async (commentId) => {
        if (!replyText.trim()) return;

        const replyData = {
            userName: user.email,
            userPhoto: user.photoURL,
            replyText,
        };

        try {
            const res = await axios.patch(
                `http://localhost:3000/comments/${commentId}/reply`,
                replyData
            );

            if (res.data.success) {
                // Backend এ reply successfully save হলে frontend এ দেখাও
                const updatedComments = comments.map((comment) => {
                    if (comment._id === commentId) {
                        return {
                            ...comment,
                            replies: [...(comment.replies || []), res.data.reply],
                        };
                    }
                    return comment;
                });

                setComments(updatedComments);
                setReplyText("");
                setActiveCommentId(null);
            }
        } catch (error) {
            console.error("Error adding reply:", error);
        }
    };


    return (
        <div>
            {comments.length > 0 ? (
                comments.map((comment, i) => {
                    const { _id, userProfile, userName, commentText, replies } = comment;
                    return (
                        <div
                            key={_id || i}
                            className="w-full p-5 border rounded-2xl flex flex-col gap-5 mt-3"
                        >
                            {/* 🧑‍💬 User Info */}
                            <div className="flex gap-3 items-center">
                                <img
                                    src={userProfile}
                                    alt=""
                                    className="w-12 h-12 rounded-full"
                                />
                                <h2 className="font-bold">{userName}</h2>
                            </div>

                            {/* 💬 Comment Text */}
                            <div className="text-sm text-gray-500">
                                <p>{commentText}</p>
                            </div>

                            {/* 🔁 Reply Button */}
                            <button
                                onClick={() =>
                                    setActiveCommentId(activeCommentId === _id ? null : _id)
                                }
                                className="text-blue-500 text-sm hover:underline w-fit"
                            >
                                Reply
                            </button>

                            {/* ✍️ Reply Input */}
                            {activeCommentId === _id && (
                                <div className="flex flex-col gap-2 ml-10 mt-2">
                                    <div>
                                        <div className='flex gap-2 items-center font-bold mb-2'>
                                            <img src={user.photoURL} alt="" className='w-12 h-12 rounded-full ' />
                                            <h2 className='text-sm'>{user.email}</h2>
                                        </div>
                                        <textarea
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                            placeholder="Write your reply..."
                                            className="border rounded-lg p-2 w-full text-sm"
                                        />
                                    </div>
                                    <button
                                        onClick={() => handleReplySubmit(_id)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded-md w-fit text-sm"
                                    >
                                        Post Reply
                                    </button>
                                </div>
                            )}

                            {/* 💬 All Replies */}
                            {replies && replies.length > 0 && (
                                <div className="ml-10 mt-3 space-y-2">
                                    {replies.map((reply, index) => (
                                        <div
                                            key={index}
                                            className="p-3 border rounded-lg bg-gray-50"
                                        >
                                            <div className='flex gap-2 items-center'>
                                                <img src={reply.userPhoto} alt="" className='w-12 h-12 rounded-full' />
                                                <h4 className="font-semibold text-sm">
                                                    {reply.userName}
                                                </h4>
                                            </div>
                                            <p className="text-xs text-gray-600">
                                                {reply.replyText}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })
            ) : (
                <p className="text-gray-400 text-sm mt-3">No comments yet.</p>
            )}
        </div>
    );
};

export default AllComments;
