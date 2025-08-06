
export const commentsPromise = (id) => {
    return fetch(`https://assignment-11-server-chi-one.vercel.app/comments?blogsId=${id}`).then(res => res.json());
}