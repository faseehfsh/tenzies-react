import { useState, useRef, useEffect } from "react";
import Die from "./Die";
import { nanoid } from "nanoid";
import Confetti from 'react-confetti'


export default function App() {

    const [dice, setDice] = useState(() => generateAllNewDice())
    const buttonRef = useRef(null)

    const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)

    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    },[gameWon])
        

    // function generateAllNewDice() {
    //     return new Array(10)
    //         .fill(0)
    //         .map(() => Math.ceil(Math.random() * 6))
    // }

    const diceElements = dice.map(die => <Die
        key={die.id}
        value={die.value}
        isHeld={die.isHeld}
        hold={() => hold(die.id)} />)

    function generateAllNewDice() {
        const diceArray = []
        for (let i = 0; i < 10; i++) {
            diceArray.push(
                {
                    value: Math.floor(Math.random() * 6 + 1),
                    isHeld: false,
                    id: nanoid()
                }
            )
        }

        return diceArray
    }
    
    function rollDice() {

        if (gameWon) {
            setDice(generateAllNewDice())
            
        }
        else {
            setDice(prevDice =>
                prevDice.map(die =>
                    die.isHeld ?
                        die
                        : { ...die, value: Math.floor(Math.random() * 6 + 1) }
                ))    
        }
        
    }

    function hold(id) {
        setDice(prevDice => 
            prevDice.map(die => 
                die.id === id ?
                    { ...die, isHeld: !die.isHeld }
                    : die
            ))
    }

    return (
        <main>
            {gameWon && <Confetti />}
            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {diceElements}
            </div>
            <button ref={buttonRef}
                className="roll-dice"
                onClick={rollDice}>{gameWon ? "New Game" : "Roll"}
            </button>
            
        </main>
    )
}
