import './question.css'

export default function Question({ question, onAnswerClick=()=>{} }) {
    return (
        <div className='qution-con'>
            <h3 className='q-title'>{question.question}</h3>
            <ul className='options'>
                {question.answerOptions.map((opt) => {
                    return (
                        <li key={opt.text}>
                            <button className='ans-btn' onClick={() => onAnswerClick(opt.isCorrect)}>{opt.text}</button>
                        </li>
                    )
                })}
            </ul>


        </div>
    )
}
