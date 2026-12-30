import type { SubmitEvent } from 'react'
import { settingsDefaults } from '../timer/timerReducer'

type SettingsProps = {
  isSaved: boolean
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

export default function Settings({ isSaved, onSubmit }: SettingsProps) {
  return (
    <form className="settings" onSubmit={onSubmit}>
      <div className="settings-legend">
        <h2>Settings</h2>
        {isSaved && <span className="saved-indicator" role="status">✓ Saved</span>}
      </div>
      <div className="settings-group">
        <div className="settings-option">
          <label htmlFor="work-duration">Work Duration:</label>
          <input type="number" name="work-duration" id="work-duration" min="1" max="180" defaultValue={settingsDefaults.workDuration} /> minutes
        </div>
        <div className="settings-option">
          <label htmlFor="short-break-duration">Short break Duration:</label>
          <input type="number" name="short-break-duration" id="short-break-duration" min="1" max="180" defaultValue={settingsDefaults.shortBreakDuration} /> minutes
        </div>
        <div className="settings-option">
          <label htmlFor="long-break-duration">Long break Duration:</label>
          <input type="number" name="long-break-duration" id="long-break-duration" min="1" max="180" defaultValue={settingsDefaults.longBreakDuration} /> minutes
        </div>
      </div>
      <div className="save-settings">
        <button type="submit" id="submit">Save Settings</button>
      </div>
    </form>
  )
}
