import React, { use } from 'react';
import MyWishList from './MyWishList';

const WishListFatching = ({wishListPromise}) => {

    const datas = use(wishListPromise);

    return (
        <div>
            <MyWishList datas={datas}></MyWishList>
        </div>
    );
};

export default WishListFatching;