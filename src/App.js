import { useDispatch, useSelector } from 'react-redux';
import Question from './components/Question';
import Result from './components/Result';
import { submitAnswers } from './features/questionnaire/questionnaireSlice';
import styles from './App.module.css';

function App() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.questionnaire.questions);

  return (
    <div className={styles.app}>
      <h1>Questionnaire</h1>

      {questions.map((question) => (
        <Question key={question.id} question={question} />
      ))}

      <button onClick={() => dispatch(submitAnswers())}>
        Submit
      </button>

      <Result />
    </div>
  );
}

export default App;