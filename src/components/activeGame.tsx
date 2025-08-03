'use client'
import { Dispatch, SetStateAction, useRef, useState } from "react"

export interface ActiveGameInterface {
    username: string,
    setUsername: Dispatch<SetStateAction<string>>
}

export default function ActiveGame(params: ActiveGameInterface) {
    const ref = useRef<HTMLDivElement>(null)
    const [playerScore, setPlayerScore] = useState<number>(0)
    const [cpuScore, setCPUScore] = useState<number>(0)
    return (<div id="game-screen">
        <div id="score-tally">
            <p id="score"> {params.username}: {playerScore} v CPU: {cpuScore} </p>
        </div>
        <form id="game-form">
            <div className="form-group" ref={ref}>
                <label htmlFor="user-selection"> Select your Choice </label>
                <select id="user-selection" name="user-selection" className="custom-select">
                    <option value='rock'> Rock </option>
                    <option value='paper'> Paper </option>
                    <option value='scissors'> Scissors </option>
                </select>
            </div>
        </form>
        <button id="go-button" className="btn btn-success" onClick={play}> Go </button>
        <p id="game-history"></p>
    </div>)
    function play() {
        const playerInput = (ref?.current?.getElementsByClassName('custom-select')[0] as HTMLSelectElement).value
        var winner;
        //Generate CPU Input
        const acceptedValues = [`rock`, `paper`, `scissors`];
        const cpuInput = acceptedValues[Math.floor(Math.random() * (acceptedValues.length))];
        //Check Winner
        if (playerInput === cpuInput) {
            winner = 'No one';
        } else if ((playerInput === "rock" && cpuInput === "scissors") || (playerInput === "paper" && cpuInput === "rock") || (playerInput === "scissors" && cpuInput === "paper")) {
            winner = params.username;
            setPlayerScore(playerScore + 1)
        } else {
            winner = 'CPU';
            setCPUScore(cpuScore + 1)
        }
        //Update Score
        console.log(`${params.username} selected ${playerInput}, CPU selected ${cpuInput}: ${winner} wins!`)
    }
}