import { useEffect, useRef } from 'react'
import RegularButton from './RegularButton'

/**
 * GameOver Component
 * -------------------
 * Shows a message when all cards are matched
 *
 * Props:
 * - handleClick: function to restart the game
 *
 * Accessibility:
 * - Focus is automatically set for screen reader users
 */
export default function GameOver({ handleClick }) {
    const divRef = useRef(null)

    useEffect(() => {
        divRef.current.focus()
    }, [])

    return (
        <div
            className="wrapper wrapper--accent"
            tabIndex={0}
            ref={divRef}
        >
            <p className="p--large">You've matched all the memory cards!</p>
            <RegularButton handleClick={handleClick}>
                Play again
            </RegularButton>
        </div>
    )
}