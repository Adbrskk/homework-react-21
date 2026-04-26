import { useSelector } from 'react-redux';
import styles from './Result.module.css';

function Result() {
  const score = useSelector((state) => state.questionnaire.score);

  if (score === null) {
    return null;
  }

  return <h2 className={styles.result}>Your Score: {score}</h2>;
}

export default Result;