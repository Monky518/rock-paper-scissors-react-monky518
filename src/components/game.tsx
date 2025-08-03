'use client'
import { useState } from "react"
import InactiveGame from "./inactiveGame"
import ActiveGame from "./activeGame"

export default function Game() {
    const [gameState, setGameState] = useState<'inactive' | 'active'>('inactive')
    const [username, setUsername] = useState<string>('Player')
    return (
        <div className='container'>
            <h1> Rock Paper Scissors </h1>
            {
                gameState === 'inactive' ?
                    <InactiveGame
                        gameState={gameState}
                        setGameState={setGameState}
                        username={username}
                        setUsername={setUsername}
                    /> : <ActiveGame
                        username={username}
                        setUsername={setUsername}
                    />
            }
        </div>
    )
}