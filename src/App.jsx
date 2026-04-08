import { useState, useEffect } from 'react'
import Form from './components/Form'
import MemoryCard from './components/MemoryCard'
import AssistiveTechInfo from './components/AssistiveTechInfo'
import GameOver from './components/GameOver'
import ErrorCard from './components/ErrorCard'

/**
 * Main App Component
 * -------------------
 * Controls the entire memory game flow:
 * - Form input
 * - Starting the game
 * - Fetching emoji data
 * - Card selection logic
 * - Matching logic
 * - Game reset
 * - Error handling
 */
export default function App() {
    
    /**
     * Default form values used before the game starts
     * category = emoji type
     * number = total number of cards
     */
    const initialFormData = {
        category: "animals-and-nature",
        number: 10
    }
    
    /**
     * STATE MANAGEMENT
     * ----------------
     * Each state controls a different part of the game
     */
    
    // Stores current form values selected by user
    const [formData, setFormData] = useState(initialFormData)
    
    // Controls whether the game board should be displayed
    const [isGameOn, setIsGameOn] = useState(false)
    
    // Stores shuffled emoji cards used in the game
    const [emojisData, setEmojisData] = useState([])
    
    // Stores currently selected cards
    const [selectedCards, setSelectedCards] = useState([])
    
    // Stores cards that have already been matched
    const [matchedCards, setMatchedCards] = useState([])
    
    // Checks if player has matched all cards
    const [areAllCardsMatched, setAreAllCardsMatched] = useState(false)
    
    // Controls API / fetch error screen
    const [isError, setIsError] = useState(false)

    /**
     * MATCH CHECKER
     * -------------
     * Runs every time selectedCards changes
     * Checks if 2 selected cards have the same name
     */
    useEffect(() => {
        if (
            selectedCards.length === 2 &&
            selectedCards[0].name === selectedCards[1].name
        ) {
            setMatchedCards(prevMatchedCards => [
                ...prevMatchedCards,
                ...selectedCards
            ])
        }
    }, [selectedCards])

    /**
     * GAME COMPLETION CHECK
     * ----------------------
     * Runs every time matchedCards changes
     * If all cards are matched -> game over
     */
    useEffect(() => {
        if (
            emojisData.length &&
            matchedCards.length === emojisData.length
        ) {
            setAreAllCardsMatched(true)
        }
    }, [matchedCards])



    /**
     * FORM INPUT HANDLER
     * ------------------
     * Updates form state when user changes category or number
     */
    function handleFormChange(e) {
        setFormData(prevFormData => ({
            ...prevFormData,
            [e.target.name]: e.target.value
        }))
    }

    /**
     * START GAME FUNCTION
     * -------------------
     * 1. Prevents page refresh
     * 2. Fetches emoji data from API
     * 3. Selects random emojis
     * 4. Duplicates them into pairs
     * 5. Shuffles them
     * 6. Starts the game
     */
    async function startGame(e) {
        e.preventDefault()

        try {
            const response = await fetch(
                `https://emojihub.yurace.pro/api/all/category/${formData.category}`
            )

            // Throws error if API request fails
            if (!response.ok) {
                throw new Error("Could not fetch data from API")
            }

            const data = await response.json()

            // Get random unique emojis
            const dataSlice = await getDataSlice(data)

            // Duplicate + shuffle cards
            const emojisArray = await getEmojisArray(dataSlice)

            // Save game cards
            setEmojisData(emojisArray)

            // Show game board
            setIsGameOn(true)

        } catch (err) {
            console.error(err)
            setIsError(true)
        }
    }

    /**
     * GET RANDOM DATA SLICE
     * ----------------------
     * Creates a smaller array of randomly selected emojis
     */
    async function getDataSlice(data) {
        const randomIndices = getRandomIndices(data)

        const dataSlice = randomIndices.reduce((array, index) => {
            array.push(data[index])
            return array
        }, [])

        return dataSlice
    }

    /**
     * GENERATE UNIQUE RANDOM INDICES
     * -------------------------------
     * Creates unique random positions from API data
     * Used to avoid duplicate emoji choices before pairing
     */
    function getRandomIndices(data) {
        const randomIndicesArray = []

        for (let i = 0; i < formData.number / 2; i++) {
            const randomNum = Math.floor(Math.random() * data.length)

            if (!randomIndicesArray.includes(randomNum)) {
                randomIndicesArray.push(randomNum)
            } else {
                i-- // retry if duplicate index found
            }
        }

        return randomIndicesArray
    }

    /**
     * CREATE CARD PAIRS + SHUFFLE
     * ----------------------------
     * Duplicates emoji list to create pairs
     * Then randomly shuffles the full deck
     */
    async function getEmojisArray(data) {
        const pairedEmojisArray = [...data, ...data]

        // Fisher-Yates shuffle algorithm
        for (let i = pairedEmojisArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))

            const temp = pairedEmojisArray[i]
            pairedEmojisArray[i] = pairedEmojisArray[j]
            pairedEmojisArray[j] = temp
        }

        return pairedEmojisArray
    }

    /**
     * CARD CLICK HANDLER
     * ------------------
     * Controls selected cards logic
     * - max 2 cards at a time
     * - resets selection after second click
     */
    function turnCard(name, index) {
        if (selectedCards.length < 2) {
            setSelectedCards(prevSelectedCards => [
                ...prevSelectedCards,
                { name, index }
            ])
        } else if (selectedCards.length === 2) {
            setSelectedCards([{ name, index }])
        }
    }

    /**
     * RESET GAME
     * ----------
     * Returns app to initial game state
     */
    function resetGame() {
        setIsGameOn(false)
        setSelectedCards([])
        setMatchedCards([])
        setAreAllCardsMatched(false)
    }

    /**
     * RESET ERROR SCREEN
     * ------------------
     * Hides error message and returns to form
     */
    function resetError() {
        setIsError(false)
    }

    /**
     * UI RENDERING
     * ------------
     * Controls what is displayed based on game state
     */
    return (
        <main>
            <h1>Memory</h1>

            {!isGameOn && !isError && (
                <Form
                    handleSubmit={startGame}
                    handleChange={handleFormChange}
                />
            )}

            {isGameOn && !areAllCardsMatched && (
                <AssistiveTechInfo
                    emojisData={emojisData}
                    matchedCards={matchedCards}
                />
            )}

            {areAllCardsMatched && (
                <GameOver handleClick={resetGame} />
            )}

            {isGameOn && (
                <MemoryCard
                    handleClick={turnCard}
                    data={emojisData}
                    selectedCards={selectedCards}
                    matchedCards={matchedCards}
                />
            )}

            {isError && (
                <ErrorCard handleClick={resetError} />
            )}
        </main>
    )
}