import { useState, useEffect, useReducer, useRef, type SubmitEvent } from 'react'
import alarm from '../assets/alarm.mp3'
import { initialTimerState, timerReducer } from '../timer/timerReducer'
import Settings from './Settings'

export default function Timer() {
  const [timerState, dispatch] = useReducer(timerReducer, initialTimerState)
  const { count, timerType, isRunning } = timerState
  const [error, setError] = useState("")
  const [settingsSaved, setSettingsSaved] = useState(false)
  const saveStatusTimeoutRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (saveStatusTimeoutRef.current !== null) {
      window.clearTimeout(saveStatusTimeoutRef.current)
    }
  }, [])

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
    dispatch({ type: "phaseCompleted" })
  }, [count])

  const displayCurrentTimeLeft = () => {
    const minutes = Math.floor(count / 60)
    const seconds = count % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const statusMessage = error || (
    timerType === "work"
      ? "Focus time"
      : timerType === "shortBreak"
        ? "Short break"
        : "Long break"
  )

  function clearSavedStatus() {
    if (saveStatusTimeoutRef.current !== null) {
      window.clearTimeout(saveStatusTimeoutRef.current)
      saveStatusTimeoutRef.current = null
    }
    setSettingsSaved(false)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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
      clearSavedStatus()
      setError("Durations must be positive whole numbers.")
      return
    }

    clearSavedStatus()
    setSettingsSaved(true)
    saveStatusTimeoutRef.current = window.setTimeout(() => {
      saveStatusTimeoutRef.current = null
      setSettingsSaved(false)
    }, 2000)

    dispatch({
      type: "saveSettings",
      workDuration: workDurationValue * 60,
      shortBreakDuration: shortBreakDurationValue * 60,
      longBreakDuration: longBreakDurationValue * 60
    })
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
          dispatch({ type: "start" })
        }}>Start</button>

        <button className="stop" onClick={() => {
          dispatch({ type: "stop" })
          setError("")
        }}>Stop</button>

        <button className="reset" onClick={() => {
          dispatch({ type: "reset" })
          setError("")
        }}>Reset</button>
      </div>
      <Settings isSaved={settingsSaved} onSubmit={handleSubmit} />
    </>
  )
}
