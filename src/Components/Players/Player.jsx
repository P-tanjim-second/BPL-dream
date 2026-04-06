import { Flag, UserRound } from 'lucide-react';
import React, { use } from 'react';
import Card from './Card';

const Player = ({ playersPromise, coin, setCoin, selectedPlayers, setSelectedPlayers}) => {
    const playerData = use(playersPromise)
    return (
        <>
            {
                playerData.map((data, i) => {
                    return <Card data={data} key={i} coin={coin} setCoin={setCoin}  selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>
                })
            }
        </>
    );
};

export default Player;