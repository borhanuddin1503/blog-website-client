import React from 'react';
import Lottie from 'lottie-react';
import animationData from '../../../lottie/email.json'
import useTheme from '../../../Custom Hooks/useTheme';


const StaticOne = () => {
    const {theme} = useTheme();
    const handleEmailClick = (e) => {
        e.preventDefault();
        const form = e.target;
        const subject = encodeURIComponent(form.sub.value);
        const body = encodeURIComponent(form.body.value);

        window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=borhanuddin1503@gmail.com&su=${subject}&body=${body}`
        )

    };

    return (
        <div className='px-4 max-w-7xl mx-auto'>
            <div className={`rounded-2xl my-10 md:my-20 shadow-xl p-5 md:px-20 py-10 ${theme === 'dark'&& 'shadow-xs shadow-gray-200'}`}>
                <h2 className='text-3xl font-bold font-poppins text-center mb-10 text-heading'><span className='text-primary-color'>Email</span> us</h2>
                <div className='flex gap-5 items-center flex-col-reverse md:flex-row'>
                    <form onSubmit={handleEmailClick} className='w-full flex-1 flex flex-col gap-5'>
                        <textarea name="sub" id="sub" rows={2} className='resize-none w-full border rounded-xl p-5' placeholder='Write your Subject here'></textarea>
                        <textarea name="body" id="body" rows={10} className='resize-none w-full border rounded-xl p-5' placeholder='Write your explaination here'></textarea>
                        <input type="submit" value="Sent Email" className='btn btn-primary w-full rounded-2xl' />
                    </form>
                    <div className='flex-1'>

                        <Lottie animationData={animationData}></Lottie>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaticOne;