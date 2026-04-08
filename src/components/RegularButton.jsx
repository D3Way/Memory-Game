/**
 * RegularButton Component
 * ------------------------
 * Standard text button used throughout the app
 *
 * Props:
 * - children: button text
 * - handleClick: click handler function
 */
export default function RegularButton({ children, handleClick }) {
    return (
        <button
            className="btn btn--text"
            onClick={handleClick}
        >
            {children}
        </button>
    )
}