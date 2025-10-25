import React from 'react';
import useTheme from '../../../Custom Hooks/useTheme';

const StaticTwo = () => {
    const { theme } = useTheme();
    return (
        <div className=' rounded-2xl max-w-7xl mx-auto px-4'>
            <div className={`md:my-20 my-10  text-center  shadow-xl  md:py-20 md:px-20 p-5 ${theme === 'dark' && 'border border-gray-500'} rounded-2xl`} >
                <h2 className="text-3xl md:text-3xl font-bold  mb-4">Why Join <span className='text-primary-color'>TechBlog?</span></h2>
                <p className="text-gray-500 mb-10 text-lg">At TechBlog, we believe hobbies connect people. Here’s why you’ll love joining us:</p>
                <div className="grid gap-6 md:grid-cols-3 text-left">
                    <div className=" p-6 border border-gray-500 rounded-xl flex flex-col justify-between">
                        <div><h3 className="text-xl font-semibold mb-2">🤝 Make New Friends</h3>
                            <p className='text-gray-500'>Connect with people who share your interests and passions locally.</p>
                        </div>
                        <div data-tooltip-id="my-tooltip" data-tooltip-content="Show Details!" className="p-5 rounded-full bg-primary-color w-min mt-5 cursor-pointer"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z"></path></svg></div>
                    </div>

                    <div className=" p-6 border border-gray-500 rounded-xl flex flex-col justify-between">
                        <div><h3 className="text-xl font-semibold mb-2">📚 Learn &amp; Grow</h3><p className='text-gray-500'>Join active groups to improve your skills, learn from others, and stay motivated.</p></div><div data-tooltip-id="my-tooltip" data-tooltip-content="Show Details!" className="p-5 rounded-full bg-primary-color w-min mt-5 float-right cursor-pointer"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z"></path></svg></div></div>

                    <div className=" p-6 border border-gray-500 rounded-xl flex flex-col justify-between">
                        <div><h3 className="text-xl font-semibold mb-2">🌍 Build Community</h3><p className='text-gray-500'>Be part of meaningful communities that support, inspire, and create impact.</p></div><div data-tooltip-id="my-tooltip" data-tooltip-content="Show Details!" className="p-5 rounded-full bg-primary-color w-min mt-5 float-right cursor-pointer"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z"></path></svg></div></div></div>
            </div>
        </div>
    );
};

export default StaticTwo;