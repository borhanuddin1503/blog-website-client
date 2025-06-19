import React, { Suspense } from 'react';
import { MyWishListApiPromise } from './WishLIstApi';
import MyWishList from './MyWishList';
import useAuth from '../../Custom Hooks/useAuth';
import WishListFatching from './WishListFatching';

const WishList = () => {
    const {user} = useAuth();
    const wishListPromise = MyWishListApiPromise(user.email);

    return (
        <div>
            <Suspense fallback={<div className='h-screen w-full flex items-center justify-center'>
                <span className="loading loading-spinner text-error"></span>
            </div>}>
                <WishListFatching wishListPromise={wishListPromise}></WishListFatching>
            </Suspense>
        </div>
    );
};

export default WishList;