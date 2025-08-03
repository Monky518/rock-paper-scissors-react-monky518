import { Dispatch, SetStateAction, useRef } from "react"

export interface InactiveGameInterface {
    gameState: "inactive" | "active",
    setGameState: Dispatch<SetStateAction<"inactive" | "active">>
    username: string,
    setUsername: Dispatch<SetStateAction<string>>
}

export default function InactiveGame(params: InactiveGameInterface) {
    const ref = useRef<HTMLDivElement>(null)
    function startGame() {
        const value = (ref?.current?.getElementsByClassName('form-control')[0] as HTMLInputElement).value
        params.setUsername(value)
        params.setGameState('active')
    }
    return (
        <div id='welcome-screen' ref={ref}>
            <form id='name-form'>
                <div className='form-group'>
                    <label htmlFor="username"> Type your Name: </label>
                    <input id="username" name="username" placeholder="Enter Name Here..." className="form-control"></input>
                </div>
                <button id="start-game-button" className="btn btn-primary" onClick={startGame}> Start Game </button>
            </form>
        </div>
    )
}