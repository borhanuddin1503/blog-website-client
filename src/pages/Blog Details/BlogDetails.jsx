import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import useAuth from "../../Custom Hooks/useAuth";
import axios from "axios";
import Swal from "sweetalert2";
import AllComments from "./AllComments";
import useTheme from "../../Custom Hooks/useTheme";
import { FaShareAlt } from "react-icons/fa";

const BlogDetails = () => {
    const blogData = useLoaderData();
    const { _id, select, title, photo, description, longDescription, email } = blogData;
    const { user } = useAuth();
    const { theme } = useTheme();

    const [comments, setComments] = useState([]);
    const [likes, setLikes] = useState(blogData.likes || []);
    const [unlikes, setUnlikes] = useState(blogData.unlikes || []);
    const isLiked = likes.includes(user?.email);
    const isUnliked = unlikes.includes(user?.email);

    // 🔹 Fetch Comments
    useEffect(() => {
        axios.get(`http://localhost:3000/comments?blogsId=${_id}`)
            .then((res) => setComments(res.data))
            .catch(() => setComments([]));
    }, [_id]);

    // 🔹 Like
    const handleLike = async () => {
        if (!user) return Swal.fire("Please login first");
        try {
            const res = await axios.patch(`http://localhost:3000/blogs/${_id}/like`, { email: user.email });
            if (res.data.modifiedCount > 0) {
                if (isLiked) setLikes(likes.filter(l => l !== user.email));
                else {
                    setLikes([...likes, user.email]);
                    if (isUnliked) setUnlikes(unlikes.filter(u => u !== user.email));
                }
            }
        } catch {
            Swal.fire("Error liking post", "", "error");
        }
    };

    // 🔹 Unlike
    const handleUnlike = async () => {
        if (!user) return Swal.fire("Please login first");
        try {
            const res = await axios.patch(`http://localhost:3000/blogs/${_id}/unlike`, { email: user.email });
            if (res.data.modifiedCount > 0) {
                if (isUnliked) setUnlikes(unlikes.filter(u => u !== user.email));
                else {
                    setUnlikes([...unlikes, user.email]);
                    if (isLiked) setLikes(likes.filter(l => l !== user.email));
                }
            }
        } catch {
            Swal.fire("Error unliking post", "", "error");
        }
    };

    // 🔹 Add Comment
    const handleAddComment = (e) => {
        e.preventDefault();
        const form = e.target;
        const commentText = form.commentText.value;

        const commentInfo = {
            blogsId: _id,
            userName: user.displayName || user.email,
            userProfile: user.photoURL,
            commentText,
        };

        axios.post("http://localhost:3000/comments", commentInfo)
            .then((res) => {
                if (res.data.insertedId) {
                    form.reset();
                    Swal.fire("Commented Successfully", "", "success");
                    setComments((prev) => [...prev, commentInfo]);
                }
            })
            .catch(() => Swal.fire("Something went wrong", "", "error"));
    };



    return (
        <div className="max-w-5xl mx-auto my-10 px-4">
            {/* Blog Card */}
            <div
                className={`shadow-xl rounded-2xl p-6 md:p-10 flex flex-col items-center gap-5 
        ${theme === "dark" ? "border border-gray-600 bg-gray-800" : "bg-white"}`}
            >
                {/* Category + Update */}
                <div className="flex justify-between w-full items-center">
                    <span className="px-4 py-1 bg-primary-color text-white text-sm rounded-full">
                        {select}
                    </span>
                    {email === user?.email && (
                        <Link
                            to={`/blogs/update/${_id}`}
                            className="text-primary-color font-semibold underline"
                        >
                            Edit Blog
                        </Link>
                    )}
                </div>

                {/* Title & Description */}
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="text-gray-500 text-center">{description}</p>
                <img src={photo} alt={title} className="rounded-xl max-h-[400px] object-cover" />
                <p className="text-gray-500 leading-7 text-justify">{longDescription}</p>

                {/* Like/Unlike Section */}
                <div className="flex items-center justify-center gap-6 mt-6">
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-full transition font-semibold cursor-pointer
            ${isLiked ? "bg-primary-color text-white border-primary-color" : "border-gray-400"}`}
                    >
                        ❤️ Like ({likes.length})
                    </button>

                    <button
                        onClick={handleUnlike}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-full transition font-semibold cursor-pointer 
            ${isUnliked ? "bg-red-500 text-white border-red-500" : "border-gray-400"}`}
                    >
                        💔 Unlike ({unlikes.length})
                    </button>
                </div>

                {/* Divider */}
                <hr className="border-dashed border-gray-400 w-full my-8" />

                {/* Comments Section */}
                <div className="w-full">
                    <h2 className="text-2xl font-bold mb-4">Comments ({comments.length})</h2>

                    {/* All Comments */}
                    <div className="max-h-[400px] overflow-y-auto pr-2">
                        <AllComments commentsInfo={comments} />
                    </div>

                    {/* Add Comment */}
                    {user ? (
                        email === user.email ? (
                            <p className="text-red-400 font-semibold mt-4">
                                🚫 You cannot comment on your own blog.
                            </p>
                        ) : (
                            <form onSubmit={handleAddComment} className="mt-5">
                                <div
                                    className={`p-5 rounded-2xl border flex flex-col gap-4 
                  ${theme === "dark" ? "border-gray-600 bg-gray-900" : "border-gray-300 bg-gray-50"}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={user.photoURL}
                                            alt="User"
                                            className="w-12 h-12 rounded-full"
                                        />
                                        <h2 className="font-semibold">{user.displayName || user.email}</h2>
                                    </div>
                                    <textarea
                                        name="commentText"
                                        rows={3}
                                        className="border rounded-lg p-3 resize-none outline-none focus:border-primary-color"
                                        placeholder="Write a comment..."
                                        required
                                    ></textarea>
                                    <div className="flex justify-end">
                                        <button
                                            type="submit"
                                            className="bg-primary-color text-white px-6 py-2 rounded-full hover:opacity-90 transition"
                                        >
                                            Comment
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )
                    ) : (
                        <p className="text-center text-gray-500 mt-4">
                            Please <Link to="/login" className="text-primary-color font-semibold">login</Link> to comment.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;
