import React from 'react';
import { useNavigate } from 'react-router';
import dotLotie from './animate.json';
import Lottie from 'lottie-react';

const Newsletter = () => {

    const navigate = useNavigate();
    const handleSubscribe = (e) => {
        e.preventDefault();
        navigate('/', { state: { message: 'Thank you for subscribing to our newsletter' } });
        e.target.reset();
    }

    return (
        <div className='border rounded-2xl md:p-20 p-5 flex flex-col md:flex-row items-center '>

            <Lottie animationData={dotLotie} className='flex-1'></Lottie>


            <div className='flex-1'>
                <h2 className='font-poppins text-3xl font-bold text-center text-heading'>Subscribe our Newsletter</h2>
                <form className='flex justify-center mt-5 w-full flex-col md:flex-row' onSubmit={handleSubscribe}>
                    <input type="email" required className='p-5 bg-black w-full text-white border rounded-[10px] placeholder-white' placeholder='your email' />
                    <input type="submit" className='p-5 border rounded-[10px] bg-black text-white' value={'Subscribe'} />
                </form>
            </div>
        </div>
    );
};

export default Newsletter;