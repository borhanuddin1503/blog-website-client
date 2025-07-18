export const MyWishListApiPromise = (user) => {
    return fetch(`http://localhost:3000/wishList?email=${user.email}` , { headers: { authorization: `Bearer ${user.accessToken}` } }).then(res => res.json())
}