import React from 'react';
import { useNavigate } from 'react-router';
import dotLotie from './animate.json';
import Lottie from 'lottie-react';
import useTheme from '../../../Custom Hooks/useTheme';

const Newsletter = () => {

    const navigate = useNavigate();
    const {theme} = useTheme();
    const handleSubscribe = (e) => {
        e.preventDefault();
        navigate('/', { state: { message: 'Thank you for subscribing to our newsletter' } });
        e.target.reset();
    }

    return (
        <div className='px-4 max-w-7xl mx-auto'>
            <div className={`rounded-2xl md:p-20 p-5 flex flex-col md:flex-row items-center shadow-xl ${theme === 'dark' && 'shadow-xs shadow-gray-200'}`}>
                <Lottie animationData={dotLotie} className='flex-1'></Lottie>

                <div className='flex-1'>
                    <h2 className='font-poppins text-3xl font-bold text-center text-heading'>Subscribe our <span className='text-primary-color'>Newsletter</span></h2>
                    <form className='flex justify-center mt-5 w-full flex-col md:flex-row gap-2' onSubmit={handleSubscribe}>
                        <input type="email" required className='py-2 px-4  w-full border rounded-4xl' placeholder='your email'/>
                        <input type="submit" className='p-2 px-4 rounded-4xl border bg-primary-color cursor-pointer hover:bg-transparent border-primary-color font-semibold' value={'Subscribe'} />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;