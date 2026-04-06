import React from 'react';

const Navbar = ({coin}) => {
    const listItem = ["Home", "Fixture", "Teams", "Schedules"]
    const printList = () => {
        return listItem.map((item, i) => {
            return <li key={i} className='text-gray-500 cursor-pointer'>{item}</li>
        })
    }
    return (
        <nav id='nav' className="bg-[rgba(235,235,235,0.767)] navbar max-w-11/12 mx-auto">
            <div className="flex-1">
                <img src="/assets/logo.png" alt="" />
            </div>
            <div className="flex justify-center items-center gap-5">
                <ul className='hidden gap-5 sm:flex'>
                    {printList()}
                </ul>
                <button className="btn border border-gray rounded-xl">
                    <span className='font-bold'>{coin} Coin</span>
                    <img src="/assets/dollar_1.png" alt="" />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;