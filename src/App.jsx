import { useState } from 'react'
import './App.css'
import Question from './components/Question'
import Result from './components/Result'
import questions from './constants/questions.json'

function App() {
  const [question, setQuestion] = useState(0)
  const [answer, setAnswer] = useState([])

  const handleAnswerClick = (isCorrect) => {
    setQuestion(question + 1)
    setAnswer([...answer, isCorrect])
  }

  const resetQuiz = () => {
    setQuestion(0)
    setAnswer([])
  }

  return (
    <div className='main-con'>
      <div className="title">Quiz App</div>
      {question < questions.length && (
        <Question question={questions[question]} onAnswerClick={handleAnswerClick} />
      )}

      {question === questions.length && (
        <Result question={questions} answer={answer} resetQuiz={resetQuiz} />
      )}

    </div>
  )
}

export default App
