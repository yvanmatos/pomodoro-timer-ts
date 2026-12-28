import { useState } from 'react'
import tomateImg from './assets/tomato.svg'
import './App.css'

function Header() {
  return (
    <header>
      <img src={tomateImg} className="tomate" alt="Tomate" />
      <h1>Pomodoro Timer</h1>
    </header>
  )
}

function Timer() {
  const [count, setCount] = useState("25:00")
  const [error, setError] = useState("")

  return (
    <>
      <main className="content">
        <div className="timer-display">
          <span>{count}</span>
        </div>
        <div id="error"><span>{error}</span></div>
        <div className="controls">

          <button className="start" onClick={() => {
          }}>Start</button>

          <button className="pause" onClick={() => {
            setError("")
          }}>Pause</button>

          <button className="reset" onClick={() => {
            setCount("25:00")
            setError("")
          }}>Reset</button>

        </div>
      </main>
      
    </>
  )
}

function Settings() {
  return (
    <>
    
    <div className="content">

    <form method="post" className="settings">
      <legend className="settings-legend">
        <h2>Settings</h2>
      </legend>
       <div className="settings-group">
        <div className="settings-option">
        <label htmlFor="work-duration">Work Duration:</label>
        <input type="number" id="work-duration" min="1" max="60" defaultValue={25} /> minutes
      </div>
      <div className="settings-option">
        <label htmlFor="short-break-duration">ShortBreak Duration:</label>
        <input type="number" id="short-break-duration" min="1" max="60" defaultValue={5} /> minutes
      </div>
      <div className="settings-option">
        <label htmlFor="long-break-duration">LongBreak Duration:</label>
        <input type="number" id="long-break-duration" min="1" max="60" defaultValue={15} /> minutes
      </div>
      </div>
       <div className="save-settings">
        <button type="submit" id="submit">Save Settings</button>
        <span id="saved-settings"></span>
      </div>
      
    </form>
    </div>
    </>
  )
}



function App() {
  
  return (
    <>
      <Header />
      <Timer />
      <Settings />
    </>
  )
}

export default App
