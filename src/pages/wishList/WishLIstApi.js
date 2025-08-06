export const MyWishListApiPromise = (user) => {
    return fetch(`https://assignment-11-server-chi-one.vercel.app/wishList?email=${user.email}` , { headers: { authorization: `Bearer ${user.accessToken}` } }).then(res => res.json())
}