import React from 'react';
import useAuth from '../Custom Hooks/UseAuth';
import { Navigate, useLocation } from 'react-router';

const PrivateRouter = ({children}) => {

    const { user } = useAuth();
    const location = useLocation();

    console.log(location.pathname)

    if(user){
        return children
    }else{
        return <Navigate to={'/login'} state={{from : location.pathname}}></Navigate>
    }
};

export default PrivateRouter;