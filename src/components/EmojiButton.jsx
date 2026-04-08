import { decodeEntity } from 'html-entities'

/**
 * EmojiButton Component
 * ---------------------
 * Represents a single memory card button
 * Flips content depending on selection/match state
 *
 * Props:
 * - emoji: object containing emoji info from API
 * - handleClick: function to handle card clicks
 * - selectedCardEntry: object if this card is currently selected
 * - matchedCardEntry: object if this card is already matched
 * - index: position of card in the board
 */
export default function EmojiButton({
    emoji,
    handleClick,
    selectedCardEntry,
    matchedCardEntry,
    index
}) {

    // Determine what to show on the button
    const btnContent = selectedCardEntry || matchedCardEntry 
        ? decodeEntity(emoji.htmlCode[0]) 
        : "?"

    // Determine CSS style based on state
    const btnStyle = matchedCardEntry 
        ? "btn--emoji__back--matched" 
        : selectedCardEntry 
        ? "btn--emoji__back--selected" 
        : "btn--emoji__front"

    // Determine screen reader text
    const btnAria = matchedCardEntry 
        ? `${decodeEntity(emoji.name)}. Matched.` 
        : selectedCardEntry 
        ? `${decodeEntity(emoji.name)}. Not matched yet.` 
        : "Card upside down."

    return (
        <button
            className={`btn btn--emoji ${btnStyle}`}
            onClick={selectedCardEntry ? null : handleClick} // disable click if already selected
            disabled={matchedCardEntry} // disable if already matched
            aria-label={`Position ${index + 1}: ${btnAria}`}
            aria-live="polite"
        >
            {btnContent}
        </button>
    )
}