import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLocation, useNavigate } from 'react-router';

const Root = () => {
    const location = useLocation();
    console.log(location.state)
    const toastMessage = location?.state?.message;
    const navigate = useNavigate();

    useEffect(() => {
            if(toastMessage){
                toast(toastMessage)
            }
            navigate(location.pathname, { replace: true , state: {}});
    } , [toastMessage])

    return (
        <div>
            <Outlet></Outlet>
            <ToastContainer />
        </div>
    );
};

export default Root;