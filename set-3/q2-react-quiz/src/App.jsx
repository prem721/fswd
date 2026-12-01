import React, { Component } from 'react';

const questions = [
  { id: 1, question: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extra'], answer: 'JavaScript XML' },
  { id: 2, question: 'Which hook is used to store state in a functional component?', options: ['useEffect', 'useState', 'useRef', 'useMemo'], answer: 'useState' },
  { id: 3, question: 'Which keyword declares a block-scoped variable that cannot be reassigned?', options: ['var', 'let', 'const', 'static'], answer: 'const' },
  { id: 4, question: 'How do we pass data from parent to child in React?', options: ['state', 'props', 'refs', 'events'], answer: 'props' },
];

// ---- QuestionCard (FUNCTIONAL) - receives question data through props ----
const QuestionCard = ({ question, options, selected, onSelect }) => (
  <div>
    <h3>{question}</h3>
    {options.map((opt) => (
      <button
        key={opt}
        className={`option ${selected === opt ? 'selected' : ''}`}
        onClick={() => onSelect(opt)}
      >
        {opt}
      </button>
    ))}
  </div>
);

// ---- Result (STATELESS) ----
const Result = ({ score, total, onRestart }) => (
  <div>
    <h2>Quiz Finished!</h2>
    <p>{`Your score: ${score} / ${total}`}</p>
    <button onClick={onRestart}>Restart Quiz</button>
  </div>
);

// ---- QuizController (CLASS) - state: current question, score, selected option ----
class QuizController extends Component {
  state = { current: 0, score: 0, selected: null, finished: false };

  handleSelect = (option) => this.setState({ selected: option });

  handleNext = () => {
    const { current, selected, score } = this.state;
    if (selected === null) {
      alert('Please select an option');
      return;
    }
    const newScore = selected === questions[current].answer ? score + 1 : score;

    if (current + 1 < questions.length) {
      this.setState({ current: current + 1, score: newScore, selected: null });
    } else {
      this.setState({ score: newScore, finished: true });
    }
  };

  handleRestart = () => this.setState({ current: 0, score: 0, selected: null, finished: false });

  render() {
    const { current, score, selected, finished } = this.state;

    if (finished) {
      return <Result score={score} total={questions.length} onRestart={this.handleRestart} />;
    }

    const { question, options } = questions[current];
    return (
      <div>
        <p>{`Question ${current + 1} of ${questions.length} | Score: ${score}`}</p>
        <QuestionCard question={question} options={options} selected={selected} onSelect={this.handleSelect} />
        <button onClick={this.handleNext}>
          {current + 1 === questions.length ? 'Finish' : 'Next'}
        </button>
      </div>
    );
  }
}

// ---- App ----
const QuizApp = () => (
  <div>
    <div className="header"><h1>Online Quiz</h1></div>
    <div className="container">
      <div className="box">
        <QuizController />
      </div>
    </div>
  </div>
);

export default QuizApp;
