import { useState } from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <FlashCards className="flashcards" />
    </div>
  );
}

const questions = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];

// function FlashCards() {
//   return (
//     <div className="flashcards">
//       {questions.map(({ id, question, answer }) => (
//         <FlashCard key={id} question={question} answer={answer} />
//       ))}
//     </div>
//   );
// }

function FlashCards() {
  const [selectedId, setSelectedId] = useState(9103);
  return (
    <div className="flashcards">
      {questions.map((question) => (
        <div
          key={question.id}
          className={question.id === selectedId ? "selected" : ""}
          onClick={() =>
            setSelectedId(question.id !== selectedId ? question.id : null)
          }
        >
          <p>
            {question.id === selectedId ? question.answer : question.question}
          </p>
        </div>
      ))}
    </div>
  );
}

function FlashCard({ question, answer }) {
  const [selected, setSelected] = useState(null);
  return (
    <span onClick={() => setSelected((selected) => !selected)}>
      {!selected && <div>{question}</div>}
      {selected && <div className="selected">{answer}</div>}
    </span>
  );
}
