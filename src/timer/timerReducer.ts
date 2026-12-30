export type TimerType = "work" | "shortBreak" | "longBreak"

export const settingsDefaults = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15
}

const workDuration = settingsDefaults.workDuration * 60

export type TimerState = {
  count: number
  timerType: TimerType
  workCounter: number
  isRunning: boolean
  workDuration: number
  shortBreakDuration: number
  longBreakDuration: number
}

export type TimerAction =
  | { type: "tick" }
  | { type: "phaseCompleted" }
  | { type: "start" }
  | { type: "stop" }
  | { type: "reset" }
  | {
      type: "saveSettings"
      workDuration: number
      shortBreakDuration: number
      longBreakDuration: number
    }

export const initialTimerState: TimerState = {
  count: workDuration,
  timerType: "work",
  workCounter: 0,
  isRunning: false,
  workDuration,
  shortBreakDuration: settingsDefaults.shortBreakDuration * 60,
  longBreakDuration: settingsDefaults.longBreakDuration * 60
}

export function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case "tick":
      if (!state.isRunning || state.count === 0) return state
      return { ...state, count: state.count - 1 }
    case "phaseCompleted":
      if (state.count !== 0) return state

      if (state.timerType !== "work") {
        return {
          ...state,
          count: state.workDuration,
          timerType: "work"
        }
      }

      if (state.workCounter === 3) {
        return {
          ...state,
          count: state.longBreakDuration,
          timerType: "longBreak",
          workCounter: 0
        }
      }

      return {
        ...state,
        count: state.shortBreakDuration,
        timerType: "shortBreak",
        workCounter: state.workCounter + 1
      }
    case "start":
      return { ...state, isRunning: true }
    case "stop":
      return { ...state, isRunning: false }
    case "reset":
      return {
        ...state,
        count: state.workDuration,
        timerType: "work",
        workCounter: 0,
        isRunning: false
      }
    case "saveSettings":
      return {
        ...state,
        count: action.workDuration,
        timerType: "work",
        workCounter: 0,
        isRunning: false,
        workDuration: action.workDuration,
        shortBreakDuration: action.shortBreakDuration,
        longBreakDuration: action.longBreakDuration
      }
  }
}
