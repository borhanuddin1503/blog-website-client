
export const MyBlogApiPromise = (user) => {
    return fetch(`http://localhost:3000/myBlogs?email=${user.email}` ,{headers:{authorization:`Bearer ${user.accessToken}`}}).then(res => res.json())
}