import React from 'react';
import { useNavigate } from 'react-router';

const Newsletter = () => {

    const navigate = useNavigate();
    const handleSubscribe = (e) => {
        e.preventDefault();
        navigate('/', {state:{message: 'Thank you for subscribing to our newsletter'}});
        e.target.reset();
    }

    return (
        <div className='border rounded-2xl p-20'>
            <h2 className='font-poppins text-3xl font-bold text-center'>Subscribe our Newsletter</h2>
            <form className='flex justify-center mt-5' onSubmit={handleSubscribe}>
                <input type="email" required className='p-5 bg-black text-white border rounded-[10px] placeholder-white' placeholder='your email'/>
                <input type="submit" className='p-5 border rounded-[10px] bg-black text-white' value={'Subscribe'}/>
            </form>
        </div>
    );
};

export default Newsletter;