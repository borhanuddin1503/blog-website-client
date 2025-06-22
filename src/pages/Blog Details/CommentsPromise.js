
export const commentsPromise = (id) => {
    return fetch(`http://localhost:3000/comments?blogsId=${id}`).then(res => res.json());
}