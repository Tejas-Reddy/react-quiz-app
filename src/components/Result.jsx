import './result.css'

export default function Result({question, answer, resetQuiz = () => {}}) {
    const correctAnswer = answer.filter((ans) => ans).length
  return (
    <div className='result'>
        <p>
            You answered {correctAnswer} out of {question.length} questions
            <br />
            <span className='retry-btn' onClick={resetQuiz}>Click here to retry quiz</span>
        </p>
        <ul>
            {question.map((ques, index) => {
                return (
                    <li key={index} data-correct={answer[index]}>
                        {index + 1}. {ques.question}
                    </li>
                )
            })}
        </ul>
    </div>
  )
}
