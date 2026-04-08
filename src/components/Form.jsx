import RegularButton from './RegularButton'
import Select from './Select'

/**
 * Form Component
 * ----------------
 * Renders game setup form
 *
 * Props:
 * - handleSubmit: called when Start Game is clicked
 * - handleChange: called when category or number changes
 */
export default function Form({ handleSubmit, handleChange }) {

    return (
        <div className="form-container">
            <p className="p--regular">
                Customize the game by selecting an emoji category and a number of memory cards.
            </p>
            <form className="wrapper">
                <Select handleChange={handleChange} />
                <RegularButton handleClick={handleSubmit}>
                    Start Game
                </RegularButton>
            </form>
        </div>
    )
}