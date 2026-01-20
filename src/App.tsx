import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operator, setOperator] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(display)
    } else if (operator) {
      const currentValue = parseFloat(previousValue)
      let result: number

      switch (operator) {
        case '+':
          result = currentValue + inputValue
          break
        case '-':
          result = currentValue - inputValue
          break
        case '*':
          result = currentValue * inputValue
          break
        case '/':
          result = inputValue !== 0 ? currentValue / inputValue : 0
          break
        default:
          result = inputValue
      }

      setDisplay(String(result))
      setPreviousValue(String(result))
    }

    setWaitingForOperand(true)
    setOperator(nextOperator)
  }

  const calculate = () => {
    if (!operator || previousValue === null) return

    const inputValue = parseFloat(display)
    const currentValue = parseFloat(previousValue)
    let result: number

    switch (operator) {
      case '+':
        result = currentValue + inputValue
        break
      case '-':
        result = currentValue - inputValue
        break
      case '*':
        result = currentValue * inputValue
        break
      case '/':
        result = inputValue !== 0 ? currentValue / inputValue : 0
        break
      default:
        result = inputValue
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(true)
  }

  const toggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(value * -1))
  }

  const percentage = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const Button = ({ 
    children, 
    onClick, 
    className = '' 
  }: { 
    children: React.ReactNode
    onClick: () => void
    className?: string 
  }) => (
    <button
      onClick={onClick}
      className={`flex items-center justify-center text-2xl font-medium rounded-full h-16 w-16 transition-all duration-150 active:scale-95 ${className}`}
    >
      {children}
    </button>
  )

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-80 bg-black rounded-3xl p-4">
        <div className="text-right text-white text-6xl font-light mb-4 h-20 flex items-end justify-end overflow-hidden">
          <span className={`${display.length > 8 ? 'text-4xl' : ''} ${display.length > 12 ? 'text-2xl' : ''}`}>
            {display}
          </span>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <Button onClick={clear} className="bg-gray-400 text-black hover:bg-gray-300">
            AC
          </Button>
          <Button onClick={toggleSign} className="bg-gray-400 text-black hover:bg-gray-300">
            +/-
          </Button>
          <Button onClick={percentage} className="bg-gray-400 text-black hover:bg-gray-300">
            %
          </Button>
          <Button onClick={() => performOperation('/')} className={`${operator === '/' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 text-white hover:bg-orange-400'}`}>
            /
          </Button>

          <Button onClick={() => inputDigit('7')} className="bg-gray-700 text-white hover:bg-gray-600">
            7
          </Button>
          <Button onClick={() => inputDigit('8')} className="bg-gray-700 text-white hover:bg-gray-600">
            8
          </Button>
          <Button onClick={() => inputDigit('9')} className="bg-gray-700 text-white hover:bg-gray-600">
            9
          </Button>
          <Button onClick={() => performOperation('*')} className={`${operator === '*' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 text-white hover:bg-orange-400'}`}>
            x
          </Button>

          <Button onClick={() => inputDigit('4')} className="bg-gray-700 text-white hover:bg-gray-600">
            4
          </Button>
          <Button onClick={() => inputDigit('5')} className="bg-gray-700 text-white hover:bg-gray-600">
            5
          </Button>
          <Button onClick={() => inputDigit('6')} className="bg-gray-700 text-white hover:bg-gray-600">
            6
          </Button>
          <Button onClick={() => performOperation('-')} className={`${operator === '-' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 text-white hover:bg-orange-400'}`}>
            -
          </Button>

          <Button onClick={() => inputDigit('1')} className="bg-gray-700 text-white hover:bg-gray-600">
            1
          </Button>
          <Button onClick={() => inputDigit('2')} className="bg-gray-700 text-white hover:bg-gray-600">
            2
          </Button>
          <Button onClick={() => inputDigit('3')} className="bg-gray-700 text-white hover:bg-gray-600">
            3
          </Button>
          <Button onClick={() => performOperation('+')} className={`${operator === '+' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 text-white hover:bg-orange-400'}`}>
            +
          </Button>

          <Button onClick={() => inputDigit('0')} className="bg-gray-700 text-white hover:bg-gray-600 col-span-2 w-full rounded-full">
            0
          </Button>
          <Button onClick={inputDecimal} className="bg-gray-700 text-white hover:bg-gray-600">
            .
          </Button>
          <Button onClick={calculate} className="bg-orange-500 text-white hover:bg-orange-400">
            =
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
