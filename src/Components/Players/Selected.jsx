import { Trash2 } from 'lucide-react';
import React from 'react';
import { toast } from 'react-toastify';

const Selected = ({ setActive, selectedPlayers, setSelectedPlayers, coin, setCoin }) => {
    const handleDeleteSelectedPlayer = (player) => {
        setSelectedPlayers(selectedPlayers.filter((selectedPlayer) => selectedPlayer.name !== player.name));
        setCoin(coin + player.price);
        toast.success("You deleted " + player.name)
    } 
    return (
        <div className='space-y-2'>
            {
                selectedPlayers.length === 0 ? 
                <div className='text-center'>
                    <h2 className='text-2xl font-bold'>NO Player Selected</h2>
                    <p>select a player</p>
                </div>
                : selectedPlayers.map(player => {
                    return (
                        <div key={player.id} className='p-3 flex justify-between rounded-xl border border-gray-300'>
                            <div className='flex justify-center items-center gap-2'>
                                <div className='rounded-lg bg-gray-400 h-15 w-15 overflow-clip'>
                                    <img src={player.imgUrl} className='object-contain' />
                                </div>
                                <div>
                                    <h3 className='text-xl font-bold'>{player.name}</h3>
                                    <p className='text-[14px] text-gray-500'>{player.battingStyle}</p>
                                </div>
                            </div>
                            <div className='flex justify-center items-center'>
                                <Trash2 size={16} color='red' onClick={() => handleDeleteSelectedPlayer(player)}/>
                            </div>
                        </div>
                    )
                })
            }
            <div className=' mt-5 rounded-xl w-fit border border-[#131313] p-1.5 cursor-pointer' onClick={() => setActive("available")}>
                <div className='p-2.5 bg-[#E7FE29] text-black font-bold rounded-lg'>Add new Player</div>
            </div>
        </div>
    );
};

export default Selected;