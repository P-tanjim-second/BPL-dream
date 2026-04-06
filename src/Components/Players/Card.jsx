import {Flag, UserRound } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({data, coin, setCoin, selectedPlayers, setSelectedPlayers}) => {
    const [buy, setBuy] = useState(false)
    const handleBuy = () => {
        if (coin > data.price) {
            setCoin(coin - data.price);
            toast.success("You Buy player " + data.name)
        }
        else{
            toast.error("You don't have enough coin to buy " + data.name)
            return
        }
        setSelectedPlayers([...selectedPlayers, data])
        setBuy(true)
    }
    return (
        <div className='p-5 rounded-xl flex flex-col gap-4 border border-gray-300'>
            <div className='rounded-lg h-60 overflow-hidden bg-gray-300'>
                <img className='object-cover hidden' src={data.imgUrl} onLoad={(e) => e.target.style.display = "block"} onError={(e) => e.target.style.display = "none"} />
            </div>
            <div className='flex gap-2.5 font-bold'>
                <UserRound />
                <p>{data.name}</p>
            </div>
            <div className='flex justify-between'>
                <div className='flex gap-2 text-gray-500'><Flag /> <p>{data.country}</p></div>
                <button>All-Rounder</button>
            </div>
            <div className="divider"></div>
            <p className='font-bold text-[18px]'>Rating</p>
            <div className='flex justify-between'>
                <p className='font-bold text-base'>{data.battingStyle}</p>
                <p className='text-gray-400'>{data.bowlingStyle}</p>
            </div>
            <div className='flex justify-between'>
                <p className='font-bold text-base'>Price: ${data.price}</p>
                <button className='btn' disabled={buy} onClick={() => handleBuy()}>{buy ? "Selected" : `Choose Player`}</button>
            </div>
        </div>
    );
};

export default Card;