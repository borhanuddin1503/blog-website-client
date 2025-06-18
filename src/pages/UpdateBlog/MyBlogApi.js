
export const MyBlogApiPromise = (email) => {
    return fetch(`http://localhost:3000/myBlogs?email=${email}`).then(res => res.json())
}