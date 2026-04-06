import React, { Suspense, useState } from 'react';
import Player from './Player';
import Selected from './Selected';
const fetchPlayers = () => fetch('/data.json').then(res => res.json())

const Players = ({coin, setCoin}) => {
    const [active, setActive] = useState("available")
    const [selectedPlayers, setSelectedPlayers] = useState([])
    const playersPromise = fetchPlayers();

    return (
        <div className='mt-20 max-w-11/12 mx-auto gap-5 flex flex-col'>
            <div className='flex flex-wrap justify-between items-center'>
                <h4 className='text-2xl font-bold'>{active === "available" ? "Available Player" : `Selected Players (${selectedPlayers.length}/6)`}</h4>
                <div className='flex border border-gray-300 rounded-2xl overflow-clip'>
                    <button onClick={() => setActive("available")} className={`${active === "available" ? "bg-[#E7FE29] text-black" : "bg-white text-gray-400"} cursor-pointer font-semibold px-5 py-3`}>Available</button>
                    <button onClick={() => setActive("selected")} className={`${active === "selected" ? "bg-[#E7FE29] text-black" : "bg-white text-gray-400"} cursor-pointer font-semibold px-5 py-3`}>Selected({selectedPlayers.length})</button>
                </div>
            </div>

            {
                active === "available" ? <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
                    <Player playersPromise={playersPromise} coin={coin} setCoin={setCoin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Player>
                </div>
            </Suspense> :
            <Suspense>
                <Selected setActive={setActive} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></Selected>
            </Suspense>
            }
        </div>
    );
};

export default Players;