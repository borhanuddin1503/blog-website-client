import React from 'react';
import useAuth from '../Custom Hooks/UseAuth';

const Navbar = () => {

    const {user} = useAuth();
    console.log(user)

    return (
        <div>
            
        </div>
    );
};

export default Navbar;