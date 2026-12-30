import { useState, useEffect, useReducer, type FormEvent } from 'react'
import tomateImg from './assets/tomato.svg'
import alarm from './assets/alarm.mp3'
import './App.css'

const workDuration = 25 * 60

type TimerType = "work" | "shortBreak" | "longBreak"

const settingsDefaults = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15
}

type TimerState = {
  count: number
  timerType: TimerType
  workCounter: number
}

type TimerAction =
  | { type: "tick" }
  | { type: "shortBreak"; duration: number }
  | { type: "longBreak"; duration: number }
  | { type: "work"; duration: number }
  | { type: "reset"; duration: number }

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "tick":
      return { ...state, count: Math.max(state.count - 1, 0) }
    case "shortBreak":
      return {
        ...state,
        count: action.duration,
        timerType: "shortBreak",
        workCounter: state.workCounter + 1
      }
    case "longBreak":
      return {
        ...state,
        count: action.duration,
        timerType: "longBreak",
        workCounter: 0
      }
    case "work":
      return { ...state, count: action.duration, timerType: "work" }
    case "reset":
      return { count: action.duration, timerType: "work", workCounter: 0 }
  }
}

function Header() {
  return (
    <header>
      <img src={tomateImg} className="tomate" alt="Tomate" />
      <h1>Pomodoro Timer</h1>
    </header>
  )
}

function Timer() {
  const [timerState, dispatch] = useReducer(timerReducer, {
    count: workDuration,
    timerType: "work",
    workCounter: 0
  })
  const { count, timerType, workCounter } = timerState
  const [error, setError] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [workDurationState, setWorkDurationState] = useState(workDuration)
  const [shortBreakDuration, setShortBreakDuration] = useState(5 * 60)
  const [longBreakDuration, setLongBreakDuration] = useState(15 * 60)

  useEffect(() => {
    if (!isRunning) return

    const timer = window.setInterval(() => {
      dispatch({ type: "tick" })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning])

  useEffect(() => {
    if (count !== 0) return

    const audio = new Audio(alarm)
    void audio.play().catch(() => {
      setError("Could not play the alarm. Check your browser's audio permissions.")
    })

    if (timerType === "work") {
      const nextWorkCount = workCounter + 1

      if (nextWorkCount === 4) {
        dispatch({ type: "longBreak", duration: longBreakDuration })
        return
      }

      dispatch({ type: "shortBreak", duration: shortBreakDuration })
      return
    }

    dispatch({ type: "work", duration: workDurationState })
  }, [count, timerType, workCounter, workDurationState, shortBreakDuration, longBreakDuration])

  const displayCurrentTimeLeft = () => {
    const minutes = Math.floor(count / 60)
    const seconds = count % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const statusMessage = error || (
    timerType === "work"
      ? "Focus time"
      : timerType === "shortBreak"
        ? "Short break"
        : "Long break"
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const workDurationInput = formData.get('work-duration') as string
    const shortBreakDurationInput = formData.get('short-break-duration') as string
    const longBreakDurationInput = formData.get('long-break-duration') as string

    const workDurationValue = Number(workDurationInput)
    const shortBreakDurationValue = Number(shortBreakDurationInput)
    const longBreakDurationValue = Number(longBreakDurationInput)
    

    if (![workDurationValue, shortBreakDurationValue, longBreakDurationValue]
      .every(value => Number.isSafeInteger(value) && value >= 1)) {
      setError("Durations must be positive whole numbers.")
      return
    }

    setIsRunning(false)
    dispatch({ type: "reset", duration: workDurationValue * 60 })
    setWorkDurationState(workDurationValue * 60)
    setShortBreakDuration(shortBreakDurationValue * 60)
    setLongBreakDuration(longBreakDurationValue * 60)
    setError("")
  }

  return (
    <>

      <div className={`timer-display ${timerType}`}>
        <span>{displayCurrentTimeLeft()}</span>
      </div>
      <div className={`status-message ${timerType}${error ? ' error' : ''}`} role="status" aria-live="polite">
        <span>{statusMessage}</span>
      </div>
      <div className="controls">
        <button className="start" onClick={() => {
          setError("")
          setIsRunning(true)
        }}>Start</button>

        <button className="stop" onClick={() => {
          setIsRunning(false)
          setError("")
        }}>Stop</button>

        <button className="reset" onClick={() => {
          setIsRunning(false)
          dispatch({ type: "reset", duration: workDurationState })
          setError("")
        }}>Reset</button>
      </div>
      <Settings onSubmit={handleSubmit} />
    </>
  )
}

function Settings({ onSubmit }: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <>
      <form className="settings" onSubmit={onSubmit}>
        <legend className="settings-legend">
          <h2>Settings</h2>
        </legend>
        <div className="settings-group">
          <div className="settings-option">
            <label htmlFor="work-duration">Work Duration:</label>
            <input type="number" name="work-duration" id="work-duration" min="1" defaultValue={settingsDefaults.workDuration} /> minutes
          </div>
          <div className="settings-option">
            <label htmlFor="short-break-duration">ShortBreak Duration:</label>
            <input type="number" name="short-break-duration" id="short-break-duration" min="1" defaultValue={settingsDefaults.shortBreakDuration} /> minutes
          </div>
          <div className="settings-option">
            <label htmlFor="long-break-duration">LongBreak Duration:</label>
            <input type="number" name="long-break-duration" id="long-break-duration" min="1" defaultValue={settingsDefaults.longBreakDuration} /> minutes
          </div>
        </div>
        <div className="save-settings">
          <button type="submit" id="submit">Save Settings</button>
          <span id="saved-settings"></span>
        </div>
      </form>
    </>
  )
}

function App() {
  return (
    <>
      <main className="content">
        <Header />
        <Timer />
      </main>
    </>
  )
}

export default App
