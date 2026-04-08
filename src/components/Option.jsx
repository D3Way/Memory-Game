/**
 * Option Component
 * ----------------
 * Generates <option> elements for a <select>
 *
 * Props:
 * - valueArray: array of objects { name, value }
 */
export default function Option({ valueArray }) {
    const optionEl = valueArray.map(({ name, value }) => (
        <option key={value} value={value}>
            {name ? name : value}
        </option>
    ))

    return <>{optionEl}</>
}