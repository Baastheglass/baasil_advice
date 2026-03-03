import { useState } from 'react'

function App() {
  const [userInput, setUserInput] = useState('')
  const [advice, setAdvice] = useState('Hello! Share your woes with me...')

  const handleInputChange = (e) => {
    setUserInput(e.target.value)
  }

  const handleSubmit = () => {
    if (userInput.trim()) {
      // You can add your advice logic here
      setAdvice(`Hmm, let me think about "${userInput}"...`)
      setUserInput('')
    }
  }

  return (
    <div className="app-container">
      <div className="avatar-section">
        <img src="./happy_stare.png" alt="Baasil" className="avatar" />
        <div className="thought-bubble">
          <p>{advice}</p>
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
