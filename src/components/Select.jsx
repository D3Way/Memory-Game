import { data } from '../data/data'
import Option from './Option'

/**
 * Select Component
 * ----------------
 * Renders a set of select dropdowns based on data object
 *
 * Props:
 * - handleChange: called when any select value changes
 */
export default function Select({ handleChange }) {
    const selectEl = Object.entries(data).map(([ key, value ]) => (
        <div key={key} className="form__inner-wrapper">
            <label htmlFor={key}>Select a {key}</label>
            <select
                name={key}
                id={key}
                onChange={handleChange}
            >
                <Option valueArray={value} />
            </select>
        </div>
    ))

    return <>{selectEl}</>
}