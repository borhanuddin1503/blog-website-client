import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLocation, useNavigate, useNavigation, } from 'react-router';
import Navbar from '../../shared components/Navbar';
import { Icons } from 'react-toastify/unstyled';
import useAuth from '../../Custom Hooks/useAuth';
import Footer from '../Footer/Footer';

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
        <div className='text-text-color relative'>
            <div className='sticky top-0 z-10'>
                <Navbar></Navbar>
            </div>
            {
                navigation.state === 'loading' ? <div>
                    <div className='h-screen w-full flex items-center justify-center'>
                        <span className="loading loading-spinner text-error"></span>
                    </div>
                </div> : <div className='lg:max-w-10/12 mx-auto'>
                    {loading ? <div className='h-screen w-full flex items-center justify-center'>
                        <span className="loading loading-spinner text-error"></span>
                    </div> :
                        <Outlet></Outlet>
                    }
                </div>
            }
            <div>
                <Footer></Footer>
            </div>
            <ToastContainer />
        </div>
    );
};

export default Root;