export const MyWishListApiPromise = (email) => {
    return fetch(`http://localhost:3000/wishList?email=${email}`).then(res => res.json())
}