import React from 'react';

const Hero = () => {
    return (
        <div className='my-3.5 max-w-11/12 mx-auto aspect-16/7 bg-black bg-[url("/assets/bg-shadow.png")] bg-cover rounded-2xl flex justify-center items-center overflow-clip'>
            <div className='flex flex-col backdrop-blur-[150px] h-full w-full justify-center p-2 py-4 text-center items-center gap-5 text-white'>
                <img src="/assets/banner-main.png"/>
                <h2 className='text-3xl lg:text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                <p className='text-gray-300 text-[16px] lg:text-[20px]'>Beyond Boundaries Beyond Limits</p>
                <div className='rounded-xl border border-[#E7FE29] p-1.5 cursor-pointer'>
                    <div className='p-2.5 bg-[#E7FE29] text-black font-bold rounded-lg'>Claim Free Credit</div>
                </div>
            </div>
        </div>
    );
};

export default Hero;