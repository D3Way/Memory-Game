import { useRef, useEffect } from 'react'
import RegularButton from './RegularButton'

/**
 * ErrorCard Component
 * -------------------
 * Shows an error screen if API fetch fails
 *
 * Props:
 * - handleClick: function to restart the game
 *
 * Accessibility:
 * - Focus is automatically set on render
 */
export default function ErrorCard({ handleClick }) {
    const divRef = useRef(null)

    useEffect(() => {
        divRef.current.focus() // autofocus for screen reader users
    }, [])

    return (
        <div className="wrapper wrapper--accent" ref={divRef} tabIndex={-1}>
            <p className="p--large">Sorry, there was an error.</p>
            <p className="p--regular">
                Please come back later or click the button below to try restarting the game.
            </p>
            <RegularButton handleClick={handleClick}>
                Restart game
            </RegularButton>
        </div>
    )
}