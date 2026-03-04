import { useState, useEffect, useRef } from 'react'
import { Preferences } from '@capacitor/preferences'
import { dialogue } from './dialogue'

function App() {
  const [userInput, setUserInput] = useState('')
  const [currentDialogue, setCurrentDialogue] = useState({ text: '', image: 'happy_stare.png' })
  const [isThinking, setIsThinking] = useState(false)
  const [fullText, setFullText] = useState('')
  const [displayedText, setDisplayedText] = useState('')
  const audioRef = useRef(null)
  
  // Get random item from array
  const getRandomItem = (array) => {
    return array[Math.floor(Math.random() * array.length)]
  }

  // Set random greeting on page load or retrieve from Preferences
  useEffect(() => {
    const loadGreeting = async () => {
      const { value } = await Preferences.get({ key: 'baasil_greeting' })
      if (value) {
        const greeting = JSON.parse(value)
        setCurrentDialogue(greeting)
        setFullText(greeting.text)
        setDisplayedText(greeting.text)
      } else {
        const randomGreeting = getRandomItem(dialogue.greetings)
        setCurrentDialogue(randomGreeting)
        setFullText(randomGreeting.text)
        setDisplayedText(randomGreeting.text)
        await Preferences.set({
          key: 'baasil_greeting',
          value: JSON.stringify(randomGreeting)
        })
      }
    }
    loadGreeting()
  }, [])

  // Streaming text effect
  useEffect(() => {
    if (fullText === displayedText) return
    
    let currentIndex = 0
    setDisplayedText('')
    
    // Create and play audio
    const audio = new Audio('./talking.mp3')
    audio.loop = true
    audio.play().catch(err => console.log('Audio play failed:', err))
    audioRef.current = audio
    
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(interval)
        // Stop audio when streaming is done
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.currentTime = 0
        }
      }
    }, 30)
    
    return () => {
      clearInterval(interval)
      // Clean up audio on unmount or when effect re-runs
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
    }
  }, [fullText])

  const handleInputChange = (e) => {
    setUserInput(e.target.value)
  }

  const handleSubmit = () => {
    if (userInput.trim()) {
      setIsThinking(true)
      setCurrentDialogue({ text: 'Hmm, let me think...', image: 'thinking_hard.png' })
      setFullText('Hmm, let me think...')
      setUserInput('')
      
      // Show response after 1.5 seconds
      setTimeout(() => {
        const response = getRandomItem(dialogue.responses)
        setCurrentDialogue(response)
        setFullText(response.text)
        setIsThinking(false)
      }, 1500)
    }
  }

  return (
    <div className="app-container">
      <div className="avatar-section">
        <img 
          src={`./${currentDialogue.image}`} 
          alt="Baasil" 
          className={`avatar ${isThinking ? 'thinking' : ''}`} 
        />
        <div className="thought-bubble">
          <p key={fullText}>{displayedText}</p>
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
