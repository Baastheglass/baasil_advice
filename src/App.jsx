import { useState, useEffect } from 'react'
import { dialogue } from './dialogue'

function App() {
  const [userInput, setUserInput] = useState('')
  const [currentDialogue, setCurrentDialogue] = useState({ text: '', image: 'happy_stare.png' })

  // Get random item from array
  const getRandomItem = (array) => {
    return array[Math.floor(Math.random() * array.length)]
  }

  // Set random greeting on page load
  useEffect(() => {
    setCurrentDialogue(getRandomItem(dialogue.greetings))
  }, [])

  const handleInputChange = (e) => {
    setUserInput(e.target.value)
  }

  const handleSubmit = () => {
    if (userInput.trim()) {
      setCurrentDialogue(getRandomItem(dialogue.responses))
      setUserInput('')
    }
  }

  return (
    <div className="app-container">
      <div className="avatar-section">
        <img src={`./${currentDialogue.image}`} alt="Baasil" className="avatar" />
        <div className="thought-bubble">
          <p>{currentDialogue.text}</p>
        </div>
      </div>
      <div className="input-section">
        <input 
          type="text" 
          placeholder="Share your woes" 
          value={userInput}
          onChange={handleInputChange}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        />
        <button onClick={handleSubmit}>Ask Baasil</button>
      </div>
    </div>
  )
}

export default App
