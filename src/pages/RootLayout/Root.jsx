import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLocation, useNavigate, useNavigation, } from 'react-router';
import Navbar from '../../shared components/Navbar';
import { Icons } from 'react-toastify/unstyled';
import useAuth from '../../Custom Hooks/useAuth';

const Root = () => {
    const location = useLocation();
    const toastMessage = location?.state?.message;
    const errorMessage = location?.state?.errorMessage;
    const navigate = useNavigate();
    const { observerLoading, loading } = useAuth();
    const navigation = useNavigation();

    useEffect(() => {
        if (toastMessage) {
            toast(toastMessage)
        }
        if (errorMessage) {
            toast(errorMessage)
        }
        navigate(location.pathname, { replace: true, state: {} });
    }, [toastMessage])

    if (observerLoading) {
        return <div className='h-screen w-full flex justify-center items-center'>
            <span className="loading loading-bars loading-xl"></span>
        </div>
    }

    console.log(navigation.state)

    return (
        <div className='bg-background-color text-text-color'>
            <div className='fixed z-10 w-full'>
                <Navbar></Navbar>
            </div>
            {
                navigation.state === 'loading' ? <div>
                    <div className='h-screen w-full flex items-center justify-center'>
                        <span className="loading loading-spinner text-error"></span>
                    </div>
                </div> : <div className='lg:max-w-10/12 mx-auto p-5 pt-16'>
                    {loading ? <div className='h-screen w-full flex items-center justify-center'>
                        <span className="loading loading-spinner text-error"></span>
                    </div> :
                        <Outlet></Outlet>
                    }
                </div>
            }

            <ToastContainer />
        </div>
    );
};

export default Root;