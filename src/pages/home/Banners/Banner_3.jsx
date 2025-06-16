import React from 'react';

const Banner_3 = () => {
    return (
        <div className="relative hero bg-[url('https://i.ibb.co/hJy5zpCw/images.jpg')] min-h-screen">

            <div className='absolute w-full h-full bg-black opacity-60'></div>

            <div className="hero-content text-center">
                <div className="max-w-md flex flex-col gap-10">
                    <h1 className="text-5xl font-bold text-white">
                        Your Guide to Digital Life</h1>
                    <div>
                        <button className="btn btn-primary bg-white p-5 border shadow-none text-black font-extralight">Get Started</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner_3;