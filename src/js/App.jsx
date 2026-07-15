import { useState } from 'react'
import '../css/style.css'

const questions = [
  {
    id: 1,
    question: "Which hook is used to manage state?",
    answer: "useState",
  },
  {
    id: 2,
    question: "Which hook is used for side effects?",
    answer: "useEffect",
  },
  {
    id: 3,
    question: "What syntax does React use to describe UI?",
    answer: "JSX",
  },
  {
    id: 4,
    question: "What is the virtual representation of the DOM called?",
    answer: "VirtualDOM",
  },
  {
    id: 5,
    question: "What is a reusable piece of UI called?",
    answer: "Component",
  },
  {
    id: 6,
    question: "What are inputs passed to components called?",
    answer: "Props",
  },
];

function App() {
  return (
      <div className="App">
        <FlashCards />
      </div>
  )
}

function FlashCards () {

  const [selectedId, setSelectedId] = useState(null);
  function handleClick(id) {
    setSelectedId(id !== selectedId ? id : null);
  }

  return (
      <div className="flashcards">
        {questions.map(question =>
            <div
                key={question.id}
                className={question.id === selectedId ? "selected" : ""}
                onClick={() => handleClick(question.id)}>
          <p>{question.id === selectedId ? question.answer : question.question}</p>
        </div>)}
      </div>
  )
}

export default App
