import { useDispatch, useSelector } from 'react-redux';
import { answerQuestion } from '../features/questionnaire/questionnaireSlice';
import styles from './Question.module.css';

function Question({ question }) {
  const dispatch = useDispatch();
  const selectedAnswer = useSelector(
    (state) => state.questionnaire.answers[question.id]
  );

  const handleChange = (option) => {
    dispatch(answerQuestion({ questionId: question.id, answer: option }));
  };

  return (
    <div className={styles.question}>
      <h3>{question.text}</h3>

      {question.options.map((option) => (
        <label key={option} className={styles.option}>
          <input
            type="radio"
            name={`question-${question.id}`}
            checked={selectedAnswer === option}
            onChange={() => handleChange(option)}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export default Question;