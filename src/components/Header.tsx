import tomateImg from '../assets/tomato.svg'

export default function Header() {
  return (
    <header>
      <img src={tomateImg} className="tomate" alt="Tomate" />
      <h1>Pomodoro Timer</h1>
    </header>
  )
}
